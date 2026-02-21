import { EmbedBuilder } from 'discord.js';
import { formatKoreanTime, formatMinutesToDuration } from '../../src/lib/utils/format';

export function buildKillConfirmEmbed(
  bossName: string,
  nextSpawn: Date,
  killedBy: string,
): EmbedBuilder {
  const now = new Date();
  const diffMin = Math.round((nextSpawn.getTime() - now.getTime()) / 60_000);

  return new EmbedBuilder()
    .setColor(0xd4a843)
    .setTitle(`${bossName} 처치 완료`)
    .addFields(
      {
        name: '다음 젠',
        value: formatKoreanTime(nextSpawn),
        inline: true,
      },
      {
        name: '남은 시간',
        value: formatMinutesToDuration(diffMin),
        inline: true,
      },
      {
        name: '처치자',
        value: killedBy,
        inline: true,
      },
    )
    .setFooter({ text: 'Chronos Lineage Management' })
    .setTimestamp();
}
