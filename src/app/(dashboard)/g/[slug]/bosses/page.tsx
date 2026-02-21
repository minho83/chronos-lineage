import { createServerSupabase } from '@/lib/supabase/server';
import { notFound } from 'next/navigation';
import { formatMinutesToDuration } from '@/lib/utils/format';
import { Badge } from '@/components/ui/badge';
import { Sword } from 'lucide-react';

export default async function BossesPage({
  params,
}: {
  params: { slug: string };
}) {
  const supabase = createServerSupabase();

  const { data: guild } = await supabase
    .from('guilds')
    .select('id')
    .eq('slug', params.slug)
    .single();

  if (!guild) notFound();

  const { data: bosses } = await supabase
    .from('bosses')
    .select('*')
    .eq('guild_id', guild.id)
    .order('name');

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-100 mb-1">보스 관리</h1>
          <p className="text-gray-500">보스 목록 및 젠타임 설정</p>
        </div>
      </div>

      <div className="glass-card overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="border-b border-chronos-border">
              <th className="text-left px-6 py-4 text-sm font-medium text-gray-400">보스명</th>
              <th className="text-left px-6 py-4 text-sm font-medium text-gray-400">젠 주기</th>
              <th className="text-left px-6 py-4 text-sm font-medium text-gray-400">상태</th>
              <th className="text-right px-6 py-4 text-sm font-medium text-gray-400">알림 채널</th>
            </tr>
          </thead>
          <tbody>
            {bosses?.map((boss) => (
              <tr
                key={boss.id}
                className="border-b border-chronos-border/50 hover:bg-white/[0.02] transition-colors"
              >
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <Sword size={16} className="text-chronos-gold" />
                    <span className="font-medium text-gray-200">{boss.name}</span>
                  </div>
                </td>
                <td className="px-6 py-4 text-gray-400">
                  {formatMinutesToDuration(boss.interval_minutes)}
                </td>
                <td className="px-6 py-4">
                  <Badge variant={boss.is_active ? 'success' : 'muted'}>
                    {boss.is_active ? '활성' : '비활성'}
                  </Badge>
                </td>
                <td className="px-6 py-4 text-right text-gray-500 text-sm">
                  {boss.alert_channel_id || '미설정'}
                </td>
              </tr>
            ))}
            {(!bosses || bosses.length === 0) && (
              <tr>
                <td colSpan={4} className="px-6 py-12 text-center text-gray-500">
                  등록된 보스가 없습니다
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
