import { NextRequest } from 'next/server';
import { createServerSupabase } from '@/lib/supabase/server';
import { calculateNextSpawn } from '@/lib/utils/boss-timer';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { boss_id, guild_id, killed_at, participant_ids } = body;

    if (!boss_id || !guild_id) {
      return Response.json(
        { error: 'boss_id와 guild_id는 필수입니다' },
        { status: 400 },
      );
    }

    const supabase = createServerSupabase();
    const killedAt = killed_at ? new Date(killed_at) : new Date();

    // 보스 조회
    const { data: boss, error: bossError } = await supabase
      .from('bosses')
      .select('*')
      .eq('id', boss_id)
      .eq('guild_id', guild_id)
      .single();

    if (bossError || !boss) {
      return Response.json({ error: '보스를 찾을 수 없습니다' }, { status: 404 });
    }

    // 다음 젠 시간 계산
    const nextSpawn = calculateNextSpawn(killedAt, boss.interval_minutes);

    // 킬 기록 생성
    const { error: killError } = await supabase.from('boss_kills').insert({
      boss_id,
      guild_id,
      killed_at: killedAt.toISOString(),
      participant_ids: participant_ids ?? [],
      points_awarded: 1,
    });

    if (killError) {
      return Response.json({ error: '킬 기록 실패' }, { status: 500 });
    }

    // 보스 정보 갱신 (→ Supabase Realtime으로 대시보드에 전파)
    const { data: updatedBoss, error: updateError } = await supabase
      .from('bosses')
      .update({
        last_kill_at: killedAt.toISOString(),
        next_spawn_at: nextSpawn.toISOString(),
      })
      .eq('id', boss_id)
      .select()
      .single();

    if (updateError) {
      return Response.json({ error: '보스 갱신 실패' }, { status: 500 });
    }

    return Response.json({
      success: true,
      boss: updatedBoss,
      next_spawn_at: nextSpawn.toISOString(),
    });
  } catch {
    return Response.json({ error: '서버 오류' }, { status: 500 });
  }
}
