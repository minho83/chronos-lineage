import { getAdminSupabase } from '../../src/lib/supabase/admin';
import { calculateNextSpawn } from '../../src/lib/utils/boss-timer';

interface KillParams {
  guildDiscordId: string;
  bossName: string;
  killedAt: Date;
  killedByDiscordId: string;
  killedByName: string;
}

interface KillResult {
  success: boolean;
  error?: string;
  nextSpawnAt?: string;
}

export async function recordKill(params: KillParams): Promise<KillResult> {
  const supabase = getAdminSupabase();
  const { guildDiscordId, bossName, killedAt, killedByDiscordId, killedByName } = params;

  // 1. 길드 조회
  const { data: guild } = await supabase
    .from('guilds')
    .select('id')
    .eq('discord_guild_id', guildDiscordId)
    .single();

  if (!guild) {
    return { success: false, error: '등록되지 않은 서버입니다. 먼저 Chronos에 등록해주세요.' };
  }

  // 2. 보스 조회 (대소문자 무시)
  const { data: bosses } = await supabase
    .from('bosses')
    .select('*')
    .eq('guild_id', guild.id)
    .eq('is_active', true);

  const boss = bosses?.find(
    (b) => b.name.toLowerCase() === bossName.toLowerCase(),
  );

  if (!boss) {
    return { success: false, error: `"${bossName}" 보스를 찾을 수 없습니다.` };
  }

  // 3. 참여자 조회 또는 생성
  let participant = null;
  const { data: existing } = await supabase
    .from('participants')
    .select('*')
    .eq('guild_id', guild.id)
    .eq('discord_user_id', killedByDiscordId)
    .single();

  if (existing) {
    participant = existing;
  } else {
    const { data: created } = await supabase
      .from('participants')
      .insert({
        guild_id: guild.id,
        discord_user_id: killedByDiscordId,
        user_name: killedByName,
        points: 0,
        kill_count: 0,
      })
      .select()
      .single();
    participant = created;
  }

  // 4. 다음 젠 시간 계산
  const nextSpawn = calculateNextSpawn(killedAt, boss.interval_minutes);

  // 5. 킬 기록 생성
  await supabase.from('boss_kills').insert({
    boss_id: boss.id,
    guild_id: guild.id,
    killed_by: participant?.id ?? null,
    killed_at: killedAt.toISOString(),
    participant_ids: participant ? [participant.id] : [],
    points_awarded: 1,
  });

  // 6. 보스 갱신 (→ Supabase Realtime 이벤트 발생)
  await supabase
    .from('bosses')
    .update({
      last_kill_at: killedAt.toISOString(),
      next_spawn_at: nextSpawn.toISOString(),
    })
    .eq('id', boss.id);

  // 7. 참여자 포인트/킬카운트 증가
  if (participant) {
    await supabase
      .from('participants')
      .update({
        points: participant.points + 1,
        kill_count: participant.kill_count + 1,
      })
      .eq('id', participant.id);
  }

  return {
    success: true,
    nextSpawnAt: nextSpawn.toISOString(),
  };
}
