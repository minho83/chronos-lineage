import {
  SlashCommandBuilder,
  ChatInputCommandInteraction,
  AutocompleteInteraction,
} from 'discord.js';
import { recordKill } from '../services/kill-service';
import { getAdminSupabase } from '../../src/lib/supabase/admin';
import { buildKillConfirmEmbed } from '../utils/embeds';

export const cutCommand = {
  data: new SlashCommandBuilder()
    .setName('컷')
    .setDescription('보스 처치를 기록합니다')
    .addStringOption((option) =>
      option
        .setName('보스명')
        .setDescription('처치한 보스 이름')
        .setRequired(true)
        .setAutocomplete(true),
    )
    .addStringOption((option) =>
      option
        .setName('시간')
        .setDescription('처치 시간 (HH:MM 형식, 기본: 현재)')
        .setRequired(false),
    ),

  async autocomplete(interaction: AutocompleteInteraction) {
    const focused = interaction.options.getFocused().toLowerCase();
    const guildDiscordId = interaction.guildId;
    if (!guildDiscordId) return;

    const supabase = getAdminSupabase();

    // 길드 조회
    const { data: guild } = await supabase
      .from('guilds')
      .select('id')
      .eq('discord_guild_id', guildDiscordId)
      .single();

    if (!guild) {
      await interaction.respond([]);
      return;
    }

    // 보스 이름 검색
    const { data: bosses } = await supabase
      .from('bosses')
      .select('name')
      .eq('guild_id', guild.id)
      .eq('is_active', true);

    const filtered = (bosses ?? [])
      .filter((b) => b.name.toLowerCase().includes(focused))
      .slice(0, 25)
      .map((b) => ({ name: b.name, value: b.name }));

    await interaction.respond(filtered);
  },

  async execute(interaction: ChatInputCommandInteraction) {
    const bossName = interaction.options.getString('보스명', true);
    const timeStr = interaction.options.getString('시간');
    const guildDiscordId = interaction.guildId;

    if (!guildDiscordId) {
      await interaction.reply({ content: '서버에서만 사용 가능합니다.', ephemeral: true });
      return;
    }

    await interaction.deferReply();

    // 시간 파싱
    let killedAt = new Date();
    if (timeStr) {
      const match = timeStr.match(/^(\d{1,2}):(\d{2})$/);
      if (match) {
        const now = new Date();
        killedAt = new Date(
          now.getFullYear(),
          now.getMonth(),
          now.getDate(),
          parseInt(match[1]),
          parseInt(match[2]),
        );
      }
    }

    const result = await recordKill({
      guildDiscordId,
      bossName,
      killedAt,
      killedByDiscordId: interaction.user.id,
      killedByName: interaction.user.displayName,
    });

    if (!result.success) {
      await interaction.editReply(`${result.error}`);
      return;
    }

    const embed = buildKillConfirmEmbed(
      bossName,
      new Date(result.nextSpawnAt!),
      interaction.user.displayName,
    );

    await interaction.editReply({ embeds: [embed] });
  },
};
