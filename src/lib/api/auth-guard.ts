import { auth } from '../../../auth';
import { createServerSupabase } from '@/lib/supabase/server';
import type { Guild, GuildMember } from '@/lib/types/database';
import { NextRequest } from 'next/server';

interface AuthContext {
  guild: Guild;
  member: GuildMember;
  discordId: string;
  supabase: ReturnType<typeof createServerSupabase>;
}

export async function getAuthContext(
  request: NextRequest,
  guildId?: string,
): Promise<AuthContext | Response> {
  const session = await auth();

  if (!session?.user?.discord_id) {
    return Response.json({ error: '인증이 필요합니다' }, { status: 401 });
  }

  const supabase = createServerSupabase();
  const discordId = session.user.discord_id;

  // guild_id로 직접 조회하거나 slug 헤더로 조회
  let guild: Guild | null = null;

  if (guildId) {
    const { data } = await supabase
      .from('guilds')
      .select('*')
      .eq('id', guildId)
      .single();
    guild = data;
  } else {
    const slug = request.headers.get('x-guild-slug');
    if (slug) {
      const { data } = await supabase
        .from('guilds')
        .select('*')
        .eq('slug', slug)
        .single();
      guild = data;
    }
  }

  if (!guild) {
    return Response.json({ error: '길드를 찾을 수 없습니다' }, { status: 404 });
  }

  // 멤버십 확인
  const { data: member } = await supabase
    .from('guild_members')
    .select('*')
    .eq('guild_id', guild.id)
    .eq('discord_user_id', discordId)
    .single();

  if (!member) {
    return Response.json({ error: '접근 권한이 없습니다' }, { status: 403 });
  }

  return { guild, member, discordId, supabase };
}
