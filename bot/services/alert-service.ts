import { Client, TextChannel, EmbedBuilder } from 'discord.js';
import { getAdminSupabase } from '../../src/lib/supabase/admin';
import { formatKoreanTime } from '../../src/lib/utils/format';

// 이미 알림을 보낸 보스/시간 추적 (중복 방지)
const alertedSet = new Set<string>();

function alertKey(bossId: string, minutesMark: number): string {
  const spawn = new Date();
  spawn.setSeconds(0, 0);
  return `${bossId}-${minutesMark}-${spawn.toISOString().slice(0, 16)}`;
}

export function startAlertScheduler(client: Client) {
  console.log('[Alert] 젠 알림 스케줄러 시작 (30초 간격)');

  setInterval(async () => {
    try {
      const supabase = getAdminSupabase();
      const now = new Date();
      const tenMinLater = new Date(now.getTime() + 11 * 60_000);

      // 10분 이내 젠 예정인 보스 조회
      const { data: bosses } = await supabase
        .from('bosses')
        .select('*, guilds(discord_guild_id)')
        .not('next_spawn_at', 'is', null)
        .gte('next_spawn_at', now.toISOString())
        .lte('next_spawn_at', tenMinLater.toISOString())
        .eq('is_active', true);

      if (!bosses || bosses.length === 0) return;

      for (const boss of bosses) {
        const spawnTime = new Date(boss.next_spawn_at!);
        const minutesUntil = Math.floor((spawnTime.getTime() - now.getTime()) / 60_000);

        // 10분, 5분 마크에서 알림
        const alertMarks = [10, 5];
        for (const mark of alertMarks) {
          if (minutesUntil <= mark && minutesUntil > mark - 1) {
            const key = alertKey(boss.id, mark);
            if (alertedSet.has(key)) continue;

            // 알림 채널로 전송
            const channelId = boss.alert_channel_id;
            if (!channelId) continue;

            try {
              const channel = await client.channels.fetch(channelId);
              if (channel && channel.isTextBased()) {
                const color = mark <= 5 ? 0xff0000 : 0xffaa00;
                const embed = new EmbedBuilder()
                  .setColor(color)
                  .setTitle(`${boss.name} 젠 ${mark}분 전`)
                  .setDescription(
                    `**${formatKoreanTime(spawnTime)}**에 젠 예정입니다.\n준비해주세요!`,
                  )
                  .setFooter({ text: 'Chronos 젠 알림' })
                  .setTimestamp();

                await (channel as TextChannel).send({
                  content: '@here',
                  embeds: [embed],
                });
              }
            } catch (err) {
              console.error(`[Alert] 채널 ${channelId} 전송 실패:`, err);
            }

            alertedSet.add(key);
          }
        }
      }

      // 오래된 키 정리 (1시간 이상 된 항목)
      if (alertedSet.size > 1000) {
        alertedSet.clear();
      }
    } catch (err) {
      console.error('[Alert] 스케줄러 오류:', err);
    }
  }, 30_000);
}
