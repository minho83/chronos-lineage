import { NextRequest } from 'next/server';
import { createServerSupabase } from '@/lib/supabase/server';
import { DEFAULT_BOSSES } from '@/lib/constants';

export async function GET(request: NextRequest) {
  const slug = request.nextUrl.searchParams.get('slug');
  if (!slug) {
    return Response.json({ error: 'slug 필요' }, { status: 400 });
  }

  const supabase = createServerSupabase();
  const { data, error } = await supabase
    .from('guilds')
    .select('*')
    .eq('slug', slug)
    .single();

  if (error || !data) {
    return Response.json({ error: '길드를 찾을 수 없습니다' }, { status: 404 });
  }

  return Response.json(data);
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const {
      discord_guild_id,
      name,
      slug,
      owner_discord_id,
      add_default_bosses,
    } = body;

    if (!discord_guild_id || !name || !slug || !owner_discord_id) {
      return Response.json({ error: '필수 필드 누락' }, { status: 400 });
    }

    const supabase = createServerSupabase();

    // 길드 생성
    const { data: guild, error: guildError } = await supabase
      .from('guilds')
      .insert({
        discord_guild_id,
        name,
        slug,
        owner_discord_id,
        is_premium: false,
        settings: {},
      })
      .select()
      .single();

    if (guildError) {
      if (guildError.code === '23505') {
        return Response.json({ error: '이미 등록된 길드입니다' }, { status: 409 });
      }
      return Response.json({ error: guildError.message }, { status: 500 });
    }

    // 오너를 멤버로 등록
    await supabase.from('guild_members').insert({
      guild_id: guild.id,
      discord_user_id: owner_discord_id,
      user_name: name,
      role: 'owner',
    });

    // 기본 보스 추가
    if (add_default_bosses !== false) {
      const bossInserts = DEFAULT_BOSSES.map((b) => ({
        guild_id: guild.id,
        name: b.name,
        interval_minutes: b.interval_minutes,
        is_active: true,
        last_kill_at: null,
        next_spawn_at: null,
        alert_channel_id: null,
        image_url: null,
      }));

      await supabase.from('bosses').insert(bossInserts);
    }

    return Response.json(guild, { status: 201 });
  } catch {
    return Response.json({ error: '서버 오류' }, { status: 500 });
  }
}
