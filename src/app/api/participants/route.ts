import { NextRequest } from 'next/server';
import { createServerSupabase } from '@/lib/supabase/server';

export async function GET(request: NextRequest) {
  const guildId = request.nextUrl.searchParams.get('guild_id');
  if (!guildId) {
    return Response.json({ error: 'guild_id 필요' }, { status: 400 });
  }

  const supabase = createServerSupabase();
  const { data, error } = await supabase
    .from('participants')
    .select('*')
    .eq('guild_id', guildId)
    .order('points', { ascending: false });

  if (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }

  return Response.json(data);
}

export async function PATCH(request: NextRequest) {
  try {
    const body = await request.json();
    const { id, points } = body;

    if (!id || points === undefined) {
      return Response.json({ error: 'id와 points 필요' }, { status: 400 });
    }

    const supabase = createServerSupabase();
    const { data, error } = await supabase
      .from('participants')
      .update({ points })
      .eq('id', id)
      .select()
      .single();

    if (error) {
      return Response.json({ error: error.message }, { status: 500 });
    }

    return Response.json(data);
  } catch {
    return Response.json({ error: '서버 오류' }, { status: 500 });
  }
}
