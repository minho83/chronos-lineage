import { NextRequest } from 'next/server';
import { createServerSupabase } from '@/lib/supabase/server';

export async function GET(request: NextRequest) {
  const guildId = request.nextUrl.searchParams.get('guild_id');
  if (!guildId) {
    return Response.json({ error: 'guild_id 필요' }, { status: 400 });
  }

  const supabase = createServerSupabase();
  const { data, error } = await supabase
    .from('bosses')
    .select('*')
    .eq('guild_id', guildId)
    .eq('is_active', true)
    .order('next_spawn_at', { ascending: true, nullsFirst: false });

  if (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }

  return Response.json(data);
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { guild_id, name, interval_minutes, alert_channel_id } = body;

    if (!guild_id || !name || !interval_minutes) {
      return Response.json(
        { error: 'guild_id, name, interval_minutes 필수' },
        { status: 400 },
      );
    }

    const supabase = createServerSupabase();
    const { data, error } = await supabase
      .from('bosses')
      .insert({
        guild_id,
        name,
        interval_minutes,
        alert_channel_id: alert_channel_id ?? null,
        is_active: true,
        last_kill_at: null,
        next_spawn_at: null,
        image_url: null,
      })
      .select()
      .single();

    if (error) {
      if (error.code === '23505') {
        return Response.json(
          { error: '이미 등록된 보스입니다' },
          { status: 409 },
        );
      }
      return Response.json({ error: error.message }, { status: 500 });
    }

    return Response.json(data, { status: 201 });
  } catch {
    return Response.json({ error: '서버 오류' }, { status: 500 });
  }
}
