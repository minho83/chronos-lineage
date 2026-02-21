import { SlashCommandBuilder, ChatInputCommandInteraction, EmbedBuilder } from 'discord.js';
import { getAdminSupabase } from '../../src/lib/supabase/admin';
import { getSpawnStatus, getStatusLabel } from '../../src/lib/utils/boss-timer';
import { formatKoreanTime } from '../../src/lib/utils/format';

export const timerCommand = {
  data: new SlashCommandBuilder()
    .setName('타이머')
    .setDescription('전체 보스 젠 타이머를 확인합니다'),

  async execute(interaction: ChatInputCommandInteraction) {
    const guildDiscordId = interaction.guildId;
    if (!guildDiscordId) {
      await interaction.reply({ content: '서버에서만 사용 가능합니다.', ephemeral: true });
      return;
    }

    await interaction.deferReply();

    const supabase = getAdminSupabase();

    const { data: guild } = await supabase
      .from('guilds')
      .select('id, name')
      .eq('discord_guild_id', guildDiscordId)
      .single();

    if (!guild) {
      await interaction.editReply('등록되지 않은 서버입니다. 먼저 Chronos에 등록해주세요.');
      return;
    }

    const { data: bosses } = await supabase
      .from('bosses')
      .select('*')
      .eq('guild_id', guild.id)
      .eq('is_active', true)
      .order('next_spawn_at', { ascending: true, nullsFirst: false });

    if (!bosses || bosses.length === 0) {
      await interaction.editReply('등록된 보스가 없습니다.');
      return;
    }

    const statusEmoji: Record<string, string> = {
      overdue: '🔴',
      imminent: '🔴',
      soon: '🟠',
      waiting: '🟢',
      unknown: '⚪',
    };

    const fields = bosses.map((boss) => {
      const status = getSpawnStatus(boss.next_spawn_at);
      const emoji = statusEmoji[status];

      let timeStr = '미확인';
      if (boss.next_spawn_at) {
        const diff = new Date(boss.next_spawn_at).getTime() - Date.now();
        const absDiff = Math.abs(diff);
        const h = Math.floor(absDiff / 3_600_000);
        const m = Math.floor((absDiff % 3_600_000) / 60_000);
        const prefix = diff < 0 ? '+' : '';
        timeStr = `${prefix}${h}시간 ${m}분`;
      }

      return {
        name: `${emoji} ${boss.name}`,
        value: `${getStatusLabel(status)} | ${timeStr}${
          boss.next_spawn_at ? `\n젠 예정: ${formatKoreanTime(boss.next_spawn_at)}` : ''
        }`,
        inline: true,
      };
    });

    const embed = new EmbedBuilder()
      .setColor(0xd4a843)
      .setTitle(`${guild.name} 보스 타이머`)
      .addFields(fields)
      .setFooter({ text: 'Chronos Lineage Management' })
      .setTimestamp();

    await interaction.editReply({ embeds: [embed] });
  },
};
