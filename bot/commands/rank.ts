import { SlashCommandBuilder, ChatInputCommandInteraction, EmbedBuilder } from 'discord.js';
import { getAdminSupabase } from '../../src/lib/supabase/admin';

export const rankCommand = {
  data: new SlashCommandBuilder()
    .setName('랭크')
    .setDescription('참여도 랭킹을 확인합니다'),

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
      await interaction.editReply('등록되지 않은 서버입니다.');
      return;
    }

    const { data: participants } = await supabase
      .from('participants')
      .select('*')
      .eq('guild_id', guild.id)
      .order('points', { ascending: false })
      .limit(10);

    if (!participants || participants.length === 0) {
      await interaction.editReply('참여 기록이 없습니다.');
      return;
    }

    const medals = ['🥇', '🥈', '🥉'];
    const ranking = participants
      .map((p, i) => {
        const prefix = i < 3 ? medals[i] : `\`${i + 1}.\``;
        return `${prefix} **${p.user_name}** - ${p.points}pt (${p.kill_count}회 처치)`;
      })
      .join('\n');

    const embed = new EmbedBuilder()
      .setColor(0xd4a843)
      .setTitle(`${guild.name} 참여도 랭킹`)
      .setDescription(ranking)
      .setFooter({ text: 'Chronos Lineage Management' })
      .setTimestamp();

    await interaction.editReply({ embeds: [embed] });
  },
};
