import { createServerSupabase } from '@/lib/supabase/server';
import { BossTimerList } from '@/components/dashboard/boss-timer-list';
import { notFound } from 'next/navigation';
import { Timer, Sword, AlertTriangle } from 'lucide-react';

export default async function DashboardPage({
  params,
}: {
  params: { slug: string };
}) {
  const supabase = createServerSupabase();

  // 길드 조회
  const { data: guild } = await supabase
    .from('guilds')
    .select('id, name')
    .eq('slug', params.slug)
    .single();

  if (!guild) notFound();

  // 보스 목록 조회
  const { data: bosses } = await supabase
    .from('bosses')
    .select('*')
    .eq('guild_id', guild.id)
    .eq('is_active', true)
    .order('next_spawn_at', { ascending: true, nullsFirst: false });

  // 통계
  const activeBosses = bosses?.length ?? 0;
  const overdueBosses = bosses?.filter(
    (b) => b.next_spawn_at && new Date(b.next_spawn_at) < new Date(),
  ).length ?? 0;
  const soonBosses = bosses?.filter((b) => {
    if (!b.next_spawn_at) return false;
    const diff = new Date(b.next_spawn_at).getTime() - Date.now();
    return diff > 0 && diff < 15 * 60_000;
  }).length ?? 0;

  return (
    <div>
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-100 mb-1">보스 타이머</h1>
        <p className="text-gray-500">실시간 보스 젠 카운트다운</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
        <StatCard
          icon={<Timer size={20} className="text-chronos-blue" />}
          label="활성 보스"
          value={activeBosses}
        />
        <StatCard
          icon={<Sword size={20} className="text-orange-400" />}
          label="젠 임박"
          value={soonBosses}
        />
        <StatCard
          icon={<AlertTriangle size={20} className="text-red-400" />}
          label="멍 (초과)"
          value={overdueBosses}
        />
      </div>

      {/* Boss Timer Grid */}
      <BossTimerList guildId={guild.id} initialBosses={bosses ?? []} />
    </div>
  );
}

function StatCard({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: number;
}) {
  return (
    <div className="glass-card p-4 flex items-center gap-4">
      <div className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center">
        {icon}
      </div>
      <div>
        <p className="text-xs text-gray-500">{label}</p>
        <p className="text-xl font-bold text-gray-100">{value}</p>
      </div>
    </div>
  );
}
