import { SlashCommandBuilder, ChatInputCommandInteraction, EmbedBuilder } from 'discord.js';
import { getAdminSupabase } from '../../src/lib/supabase/admin';
import { formatMinutesToDuration } from '../../src/lib/utils/format';

export const bossCommand = {
  data: new SlashCommandBuilder()
    .setName('보스')
    .setDescription('보스를 관리합니다')
    .addSubcommand((sub) =>
      sub
        .setName('추가')
        .setDescription('새 보스를 추가합니다')
        .addStringOption((opt) =>
          opt.setName('이름').setDescription('보스 이름').setRequired(true),
        )
        .addIntegerOption((opt) =>
          opt.setName('젠타임').setDescription('젠 주기 (분)').setRequired(true),
        ),
    )
    .addSubcommand((sub) =>
      sub
        .setName('삭제')
        .setDescription('보스를 삭제합니다')
        .addStringOption((opt) =>
          opt.setName('이름').setDescription('보스 이름').setRequired(true),
        ),
    )
    .addSubcommand((sub) =>
      sub.setName('목록').setDescription('등록된 보스 목록을 확인합니다'),
    ),

  async execute(interaction: ChatInputCommandInteraction) {
    const subcommand = interaction.options.getSubcommand();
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
      await interaction.editReply('등록되지 않은 서버입니다.');
      return;
    }

    switch (subcommand) {
      case '추가': {
        const name = interaction.options.getString('이름', true);
        const intervalMin = interaction.options.getInteger('젠타임', true);

        const { error } = await supabase.from('bosses').insert({
          guild_id: guild.id,
          name,
          interval_minutes: intervalMin,
          is_active: true,
          last_kill_at: null,
          next_spawn_at: null,
          alert_channel_id: interaction.channelId,
          image_url: null,
        });

        if (error) {
          if (error.code === '23505') {
            await interaction.editReply(`"${name}" 보스는 이미 등록되어 있습니다.`);
          } else {
            await interaction.editReply('보스 추가 중 오류가 발생했습니다.');
          }
          return;
        }

        await interaction.editReply(
          `**${name}** 보스가 추가되었습니다. (젠 주기: ${formatMinutesToDuration(intervalMin)})`,
        );
        break;
      }

      case '삭제': {
        const name = interaction.options.getString('이름', true);

        const { error, count } = await supabase
          .from('bosses')
          .delete()
          .eq('guild_id', guild.id)
          .eq('name', name);

        if (error || count === 0) {
          await interaction.editReply(`"${name}" 보스를 찾을 수 없습니다.`);
          return;
        }

        await interaction.editReply(`**${name}** 보스가 삭제되었습니다.`);
        break;
      }

      case '목록': {
        const { data: bosses } = await supabase
          .from('bosses')
          .select('*')
          .eq('guild_id', guild.id)
          .order('name');

        if (!bosses || bosses.length === 0) {
          await interaction.editReply('등록된 보스가 없습니다.');
          return;
        }

        const list = bosses
          .map(
            (b) =>
              `${b.is_active ? '🟢' : '⚪'} **${b.name}** - ${formatMinutesToDuration(b.interval_minutes)}`,
          )
          .join('\n');

        const embed = new EmbedBuilder()
          .setColor(0xd4a843)
          .setTitle(`${guild.name} 보스 목록`)
          .setDescription(list)
          .setFooter({ text: `총 ${bosses.length}개` })
          .setTimestamp();

        await interaction.editReply({ embeds: [embed] });
        break;
      }
    }
  },
};
