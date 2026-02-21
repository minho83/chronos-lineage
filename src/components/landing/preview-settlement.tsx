'use client';

import { useState } from 'react';
import { Coins, Clock, ChevronDown, ChevronUp, Swords, Users, Gem } from 'lucide-react';

interface BossRecord {
  id: string;
  bossName: string;
  killedAt: string;
  nextSpawn: string;
  killer: string;
  participants: string[];
  pointsEach: number;
  totalDrop: string;
  dropValue: number;
  splitPerPerson: number;
}

const mockRecords: BossRecord[] = [
  {
    id: '1',
    bossName: '데스나이트',
    killedAt: '21:32:15',
    nextSpawn: '05:32:15',
    killer: '다크세이버',
    participants: ['다크세이버', '블레이드마스터', '아이스퀸', '섀도우헌터', '스톰브링어'],
    pointsEach: 1,
    totalDrop: '데스나이트의 투구',
    dropValue: 5_000_000,
    splitPerPerson: 1_000_000,
  },
  {
    id: '2',
    bossName: '바포메트',
    killedAt: '20:15:42',
    nextSpawn: '08:15:42',
    killer: '블레이드마스터',
    participants: ['블레이드마스터', '아이스퀸', '다크세이버', '섀도우헌터'],
    pointsEach: 1,
    totalDrop: '바포메트의 지팡이',
    dropValue: 12_000_000,
    splitPerPerson: 3_000_000,
  },
  {
    id: '3',
    bossName: '자이언트웜',
    killedAt: '19:48:10',
    nextSpawn: '03:48:10',
    killer: '아이스퀸',
    participants: ['아이스퀸', '다크세이버', '스톰브링어', '블레이드마스터', '섀도우헌터', '라이트닝소드'],
    pointsEach: 1,
    totalDrop: '고대 두루마리',
    dropValue: 3_500_000,
    splitPerPerson: 583_333,
  },
  {
    id: '4',
    bossName: '안타라스',
    killedAt: '18:05:33',
    nextSpawn: '18:05:33 (+1일)',
    killer: '다크세이버',
    participants: ['다크세이버', '블레이드마스터', '아이스퀸', '섀도우헌터', '스톰브링어', '라이트닝소드', '실버문', '크림슨블레이드'],
    pointsEach: 2,
    totalDrop: '안타라스의 발톱',
    dropValue: 45_000_000,
    splitPerPerson: 5_625_000,
  },
];

const monthlySummary = {
  totalKills: 47,
  totalDropValue: 182_500_000,
  avgParticipants: 5.2,
  topEarner: { name: '다크세이버', earned: 38_750_000 },
  mvpKills: { name: '블레이드마스터', count: 14 },
};

export function PreviewSettlement() {
  return (
    <section className="py-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            보스별 <span className="gold-gradient">정산 기록</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            보스 처치 시간, 참여자, 드랍 아이템, 분배금까지
            모든 기록을 자동으로 정산합니다.
          </p>
        </div>

        {/* Preview Container */}
        <div className="glass-card p-1 rounded-2xl shadow-2xl shadow-chronos-gold/5 max-w-5xl mx-auto">
          <div className="bg-chronos-bg rounded-xl overflow-hidden">
            {/* Header */}
            <div className="flex items-center justify-between border-b border-chronos-border px-6 py-4">
              <div className="flex items-center gap-2">
                <Coins size={20} className="text-chronos-gold" />
                <span className="font-semibold text-gray-200">정산 기록</span>
                <span className="text-xs text-gray-500 bg-white/5 px-2 py-0.5 rounded-full">
                  2026년 2월
                </span>
              </div>
              <div className="flex items-center gap-2 text-xs text-gray-500">
                <Clock size={12} />
                <span>최종 갱신: 방금 전</span>
              </div>
            </div>

            {/* Monthly Summary */}
            <div className="grid grid-cols-2 md:grid-cols-5 gap-3 p-6 border-b border-chronos-border/50">
              <SummaryStat
                icon={<Swords size={14} />}
                label="총 처치"
                value={`${monthlySummary.totalKills}회`}
              />
              <SummaryStat
                icon={<Coins size={14} />}
                label="총 드랍 가치"
                value={formatGold(monthlySummary.totalDropValue)}
              />
              <SummaryStat
                icon={<Users size={14} />}
                label="평균 참여"
                value={`${monthlySummary.avgParticipants}명`}
              />
              <SummaryStat
                icon={<Gem size={14} />}
                label="최다 수익"
                value={monthlySummary.topEarner.name}
                sub={formatGold(monthlySummary.topEarner.earned)}
              />
              <SummaryStat
                icon={<Swords size={14} />}
                label="MVP"
                value={monthlySummary.mvpKills.name}
                sub={`${monthlySummary.mvpKills.count}회 처치`}
              />
            </div>

            {/* Records */}
            <div className="divide-y divide-chronos-border/30">
              {mockRecords.map((record) => (
                <RecordRow key={record.id} record={record} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function RecordRow({ record }: { record: BossRecord }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="group">
      <button
        onClick={() => setExpanded(!expanded)}
        className="w-full px-6 py-4 flex items-center gap-4 hover:bg-white/[0.02] transition-colors text-left"
      >
        {/* Boss Name + Time */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <Swords size={14} className="text-chronos-gold flex-shrink-0" />
            <span className="font-semibold text-gray-200">{record.bossName}</span>
            <span className="text-xs text-gray-500 bg-white/5 px-1.5 py-0.5 rounded">
              {record.killedAt}
            </span>
          </div>
          <div className="flex items-center gap-3 mt-1">
            <span className="text-xs text-gray-500">
              처치: <span className="text-gray-400">{record.killer}</span>
            </span>
            <span className="text-xs text-gray-500">
              참여: <span className="text-gray-400">{record.participants.length}명</span>
            </span>
          </div>
        </div>

        {/* Drop Info */}
        <div className="text-right flex-shrink-0 hidden sm:block">
          <div className="flex items-center gap-1.5 justify-end">
            <Gem size={12} className="text-purple-400" />
            <span className="text-sm text-gray-300">{record.totalDrop}</span>
          </div>
          <span className="text-xs text-chronos-gold">{formatGold(record.dropValue)}</span>
        </div>

        {/* Per Person */}
        <div className="text-right flex-shrink-0 w-24">
          <p className="text-sm font-semibold text-chronos-gold">{formatGold(record.splitPerPerson)}</p>
          <p className="text-[10px] text-gray-500">인당</p>
        </div>

        {/* Expand */}
        <div className="text-gray-500">
          {expanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
        </div>
      </button>

      {/* Expanded Detail */}
      {expanded && (
        <div className="px-6 pb-4 bg-chronos-card/30">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Participants List */}
            <div>
              <p className="text-xs text-gray-500 mb-2">참여자 ({record.participants.length}명)</p>
              <div className="flex flex-wrap gap-1.5">
                {record.participants.map((p) => (
                  <span
                    key={p}
                    className="text-xs bg-chronos-card px-2 py-1 rounded-md border border-chronos-border/50 text-gray-300"
                  >
                    {p === record.killer ? `⚔️ ${p}` : p}
                  </span>
                ))}
              </div>
            </div>

            {/* Settlement Detail */}
            <div>
              <p className="text-xs text-gray-500 mb-2">정산 내역</p>
              <div className="bg-chronos-bg rounded-lg p-3 space-y-1.5 text-xs">
                <div className="flex justify-between">
                  <span className="text-gray-500">드랍 아이템</span>
                  <span className="text-gray-300">{record.totalDrop}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">시세</span>
                  <span className="text-gray-300">{formatGold(record.dropValue)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">참여 인원</span>
                  <span className="text-gray-300">{record.participants.length}명</span>
                </div>
                <div className="flex justify-between border-t border-chronos-border/50 pt-1.5">
                  <span className="text-gray-500">포인트</span>
                  <span className="text-chronos-gold font-medium">+{record.pointsEach}pt /인</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500 font-medium">인당 분배금</span>
                  <span className="text-chronos-gold font-bold">{formatGold(record.splitPerPerson)}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Timeline */}
          <div className="mt-3 flex items-center gap-4 text-xs text-gray-500">
            <span>🕐 처치 {record.killedAt}</span>
            <span className="text-gray-600">→</span>
            <span>⏰ 다음 젠 {record.nextSpawn}</span>
          </div>
        </div>
      )}
    </div>
  );
}

function SummaryStat({
  icon,
  label,
  value,
  sub,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  sub?: string;
}) {
  return (
    <div className="bg-chronos-card/50 rounded-lg p-3 border border-chronos-border/30">
      <div className="flex items-center gap-1.5 mb-1">
        <span className="text-chronos-gold">{icon}</span>
        <span className="text-[10px] text-gray-500">{label}</span>
      </div>
      <p className="text-sm font-bold text-gray-100 truncate">{value}</p>
      {sub && <p className="text-[10px] text-gray-500 truncate">{sub}</p>}
    </div>
  );
}

function formatGold(amount: number): string {
  if (amount >= 100_000_000) {
    return `${(amount / 100_000_000).toFixed(1)}억`;
  }
  if (amount >= 10_000) {
    return `${Math.floor(amount / 10_000).toLocaleString()}만`;
  }
  return amount.toLocaleString();
}
