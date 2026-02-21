import { NextRequest } from 'next/server';
import { createServerSupabase } from '@/lib/supabase/server';

export async function GET(
  _request: NextRequest,
  { params }: { params: { id: string } },
) {
  const supabase = createServerSupabase();
  const { data, error } = await supabase
    .from('bosses')
    .select('*')
    .eq('id', params.id)
    .single();

  if (error || !data) {
    return Response.json({ error: '보스를 찾을 수 없습니다' }, { status: 404 });
  }

  return Response.json(data);
}

export async function PATCH(
  request: NextRequest,
  { params }: { params: { id: string } },
) {
  try {
    const body = await request.json();
    const supabase = createServerSupabase();

    const { data, error } = await supabase
      .from('bosses')
      .update(body)
      .eq('id', params.id)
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

export async function DELETE(
  _request: NextRequest,
  { params }: { params: { id: string } },
) {
  const supabase = createServerSupabase();
  const { error } = await supabase
    .from('bosses')
    .delete()
    .eq('id', params.id);

  if (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }

  return new Response(null, { status: 204 });
}
