import { createServerSupabase } from '@/lib/supabase/server';
import { notFound } from 'next/navigation';
import { Trophy, Medal, Award } from 'lucide-react';

export default async function ParticipantsPage({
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

  const { data: participants } = await supabase
    .from('participants')
    .select('*')
    .eq('guild_id', guild.id)
    .order('points', { ascending: false });

  const rankIcons = [
    <Trophy key="1" size={16} className="text-yellow-400" />,
    <Medal key="2" size={16} className="text-gray-300" />,
    <Award key="3" size={16} className="text-amber-600" />,
  ];

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-100 mb-1">참여자 랭킹</h1>
        <p className="text-gray-500">보스 참여 포인트 및 기여도</p>
      </div>

      <div className="glass-card overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="border-b border-chronos-border">
              <th className="text-left px-6 py-4 text-sm font-medium text-gray-400 w-16">순위</th>
              <th className="text-left px-6 py-4 text-sm font-medium text-gray-400">닉네임</th>
              <th className="text-right px-6 py-4 text-sm font-medium text-gray-400">처치 횟수</th>
              <th className="text-right px-6 py-4 text-sm font-medium text-gray-400">포인트</th>
            </tr>
          </thead>
          <tbody>
            {participants?.map((p, i) => (
              <tr
                key={p.id}
                className="border-b border-chronos-border/50 hover:bg-white/[0.02] transition-colors"
              >
                <td className="px-6 py-4">
                  <div className="flex items-center gap-2">
                    {i < 3 ? rankIcons[i] : (
                      <span className="text-sm text-gray-500 w-4 text-center">{i + 1}</span>
                    )}
                  </div>
                </td>
                <td className="px-6 py-4 font-medium text-gray-200">
                  {p.user_name}
                </td>
                <td className="px-6 py-4 text-right text-gray-400">
                  {p.kill_count}회
                </td>
                <td className="px-6 py-4 text-right">
                  <span className="font-semibold text-chronos-gold">{p.points}</span>
                  <span className="text-gray-500 text-sm ml-1">pt</span>
                </td>
              </tr>
            ))}
            {(!participants || participants.length === 0) && (
              <tr>
                <td colSpan={4} className="px-6 py-12 text-center text-gray-500">
                  참여 기록이 없습니다
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
