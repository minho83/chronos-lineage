import { createServerSupabase } from '@/lib/supabase/server';
import { notFound } from 'next/navigation';
import { Badge } from '@/components/ui/badge';
import { Shield, Crown } from 'lucide-react';

export default async function SettingsPage({
  params,
}: {
  params: { slug: string };
}) {
  const supabase = createServerSupabase();

  const { data: guild } = await supabase
    .from('guilds')
    .select('*')
    .eq('slug', params.slug)
    .single();

  if (!guild) notFound();

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-100 mb-1">혈맹 설정</h1>
        <p className="text-gray-500">혈맹 정보 및 권한 관리</p>
      </div>

      <div className="space-y-6">
        {/* Guild Info */}
        <div className="glass-card p-6">
          <h2 className="text-lg font-semibold text-gray-100 mb-4 flex items-center gap-2">
            <Shield size={20} className="text-chronos-gold" />
            혈맹 정보
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <InfoRow label="혈맹명" value={guild.name} />
            <InfoRow label="슬러그" value={guild.slug} />
            <InfoRow label="Discord 서버 ID" value={guild.discord_guild_id} />
            <div>
              <p className="text-xs text-gray-500 mb-1">플랜</p>
              <Badge variant={guild.is_premium ? 'default' : 'muted'}>
                <Crown size={12} className="mr-1" />
                {guild.is_premium ? 'Premium' : 'Free'}
              </Badge>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-xs text-gray-500 mb-1">{label}</p>
      <p className="text-sm font-medium text-gray-200">{value}</p>
    </div>
  );
}
