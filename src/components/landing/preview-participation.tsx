'use client';

import { useState } from 'react';
import { Trophy, TrendingUp, Calendar, Users } from 'lucide-react';

// Mock data
const weeklyData = [
  { day: '월', value: 12, max: 20 },
  { day: '화', value: 8, max: 20 },
  { day: '수', value: 15, max: 20 },
  { day: '목', value: 18, max: 20 },
  { day: '금', value: 20, max: 20 },
  { day: '토', value: 14, max: 20 },
  { day: '일', value: 16, max: 20 },
];

const topMembers = [
  { name: '다크세이버', points: 847, kills: 156, rate: 94, change: +12 },
  { name: '블레이드마스터', points: 723, kills: 134, rate: 87, change: +5 },
  { name: '아이스퀸', points: 691, kills: 128, rate: 83, change: -2 },
  { name: '섀도우헌터', points: 654, kills: 121, rate: 79, change: +8 },
  { name: '스톰브링어', points: 612, kills: 113, rate: 76, change: +3 },
];

const classDistribution = [
  { name: '군주', count: 3, color: 'bg-yellow-500', pct: 20 },
  { name: '기사', count: 5, color: 'bg-blue-500', pct: 33 },
  { name: '요정', count: 4, color: 'bg-green-500', pct: 27 },
  { name: '마법사', count: 2, color: 'bg-purple-500', pct: 13 },
  { name: '다엘', count: 1, color: 'bg-red-500', pct: 7 },
];

const medals = ['🥇', '🥈', '🥉'];

type TabType = 'overview' | 'weekly' | 'ranking';

export function PreviewParticipation() {
  const [activeTab, setActiveTab] = useState<TabType>('overview');

  return (
    <section className="py-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            정교한 <span className="gold-gradient">참여도 분석</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            보스 참여 기록을 자동 추적하고 시각화합니다.
            공정한 분배의 기준이 되는 데이터를 한눈에.
          </p>
        </div>

        {/* Preview Container */}
        <div className="glass-card p-1 rounded-2xl shadow-2xl shadow-chronos-gold/5 max-w-5xl mx-auto">
          <div className="bg-chronos-bg rounded-xl overflow-hidden">
            {/* Tab Header */}
            <div className="flex items-center justify-between border-b border-chronos-border px-6 py-4">
              <div className="flex items-center gap-2">
                <TrendingUp size={20} className="text-chronos-gold" />
                <span className="font-semibold text-gray-200">참여도 분석</span>
                <span className="text-xs text-gray-500 bg-white/5 px-2 py-0.5 rounded-full">
                  최강혈맹
                </span>
              </div>
              <div className="flex gap-1 bg-chronos-card rounded-lg p-1">
                {([
                  ['overview', '종합'],
                  ['weekly', '주간'],
                  ['ranking', '랭킹'],
                ] as const).map(([key, label]) => (
                  <button
                    key={key}
                    onClick={() => setActiveTab(key)}
                    className={`px-3 py-1.5 text-xs rounded-md transition-all ${
                      activeTab === key
                        ? 'bg-chronos-gold/20 text-chronos-gold'
                        : 'text-gray-400 hover:text-gray-300'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>

            {/* Tab Content */}
            <div className="p-6">
              {activeTab === 'overview' && <OverviewTab />}
              {activeTab === 'weekly' && <WeeklyTab />}
              {activeTab === 'ranking' && <RankingTab />}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function OverviewTab() {
  return (
    <div className="space-y-6">
      {/* Summary Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <MiniStat icon={<Users size={16} />} label="활성 인원" value="15명" sub="+2 이번 주" />
        <MiniStat icon={<Trophy size={16} />} label="총 처치" value="1,247" sub="이번 달" />
        <MiniStat icon={<TrendingUp size={16} />} label="평균 참여율" value="82%" sub="+5% 상승" />
        <MiniStat icon={<Calendar size={16} />} label="연속 참여" value="23일" sub="최강혈맹 기록" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Donut Chart - Class Distribution */}
        <div className="bg-chronos-card/50 rounded-xl p-5 border border-chronos-border/50">
          <h4 className="text-sm font-medium text-gray-300 mb-4">직업별 참여 분포</h4>
          <div className="flex items-center gap-6">
            {/* SVG Donut */}
            <div className="relative w-32 h-32 flex-shrink-0">
              <svg viewBox="0 0 100 100" className="w-full h-full -rotate-90">
                {(() => {
                  let offset = 0;
                  const colors = ['#eab308', '#3b82f6', '#22c55e', '#a855f7', '#ef4444'];
                  return classDistribution.map((cls, i) => {
                    const dashArray = `${cls.pct * 2.51} ${251 - cls.pct * 2.51}`;
                    const dashOffset = -offset * 2.51;
                    offset += cls.pct;
                    return (
                      <circle
                        key={cls.name}
                        cx="50" cy="50" r="40"
                        fill="none"
                        stroke={colors[i]}
                        strokeWidth="12"
                        strokeDasharray={dashArray}
                        strokeDashoffset={dashOffset}
                        className="opacity-80"
                      />
                    );
                  });
                })()}
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <span className="text-lg font-bold text-gray-100">15</span>
                  <span className="text-[10px] text-gray-500 block">명</span>
                </div>
              </div>
            </div>
            {/* Legend */}
            <div className="space-y-2 flex-1">
              {classDistribution.map((cls) => (
                <div key={cls.name} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className={`w-2.5 h-2.5 rounded-full ${cls.color}`} />
                    <span className="text-sm text-gray-300">{cls.name}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-medium text-gray-200">{cls.count}명</span>
                    <span className="text-xs text-gray-500">{cls.pct}%</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bar Chart - Top 5 */}
        <div className="bg-chronos-card/50 rounded-xl p-5 border border-chronos-border/50">
          <h4 className="text-sm font-medium text-gray-300 mb-4">TOP 5 기여자</h4>
          <div className="space-y-3">
            {topMembers.slice(0, 5).map((member, i) => (
              <div key={member.name} className="space-y-1">
                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-2">
                    <span className="w-5 text-center">
                      {i < 3 ? medals[i] : <span className="text-gray-500 text-xs">{i + 1}</span>}
                    </span>
                    <span className="text-gray-200 font-medium">{member.name}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-chronos-gold font-semibold">{member.points}pt</span>
                    <span className={`text-xs ${member.change > 0 ? 'text-green-400' : 'text-red-400'}`}>
                      {member.change > 0 ? '+' : ''}{member.change}
                    </span>
                  </div>
                </div>
                <div className="w-full bg-chronos-bg rounded-full h-1.5">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-chronos-gold/80 to-chronos-gold-light/60 transition-all"
                    style={{ width: `${(member.points / 847) * 100}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function WeeklyTab() {
  const maxVal = Math.max(...weeklyData.map((d) => d.value));

  return (
    <div className="space-y-6">
      {/* Weekly Bar Chart */}
      <div className="bg-chronos-card/50 rounded-xl p-5 border border-chronos-border/50">
        <div className="flex items-center justify-between mb-6">
          <h4 className="text-sm font-medium text-gray-300">주간 보스 처치 횟수</h4>
          <span className="text-xs text-gray-500">2026년 2월 3주차</span>
        </div>
        <div className="flex items-end justify-between gap-3 h-48">
          {weeklyData.map((d) => (
            <div key={d.day} className="flex-1 flex flex-col items-center gap-2">
              <span className="text-xs text-gray-400">{d.value}</span>
              <div className="w-full bg-chronos-bg rounded-t-md relative" style={{ height: '160px' }}>
                <div
                  className="absolute bottom-0 w-full rounded-t-md bg-gradient-to-t from-chronos-gold/90 to-chronos-gold-light/50 transition-all duration-700"
                  style={{ height: `${(d.value / maxVal) * 100}%` }}
                />
              </div>
              <span className="text-xs text-gray-500">{d.day}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Time Distribution */}
      <div className="bg-chronos-card/50 rounded-xl p-5 border border-chronos-border/50">
        <h4 className="text-sm font-medium text-gray-300 mb-4">시간대별 활동 패턴</h4>
        <div className="grid grid-cols-12 gap-1">
          {Array.from({ length: 24 }, (_, h) => {
            const intensity = [
              2, 1, 1, 0, 0, 0, 1, 2, 3, 4, 3, 3,
              4, 5, 4, 3, 3, 4, 5, 6, 7, 8, 6, 4,
            ][h];
            const colors = [
              'bg-chronos-bg', 'bg-chronos-gold/10', 'bg-chronos-gold/20',
              'bg-chronos-gold/30', 'bg-chronos-gold/40', 'bg-chronos-gold/50',
              'bg-chronos-gold/60', 'bg-chronos-gold/70', 'bg-chronos-gold/80',
            ];
            return (
              <div key={h} className="flex flex-col items-center gap-1">
                <div
                  className={`w-full aspect-square rounded-sm ${colors[intensity]}`}
                  title={`${h}시: 활동도 ${intensity}/8`}
                />
                {h % 3 === 0 && (
                  <span className="text-[9px] text-gray-600">{h}시</span>
                )}
              </div>
            );
          })}
        </div>
        <div className="flex items-center gap-1 mt-3 justify-end">
          <span className="text-[10px] text-gray-500">낮음</span>
          {['bg-chronos-gold/10', 'bg-chronos-gold/30', 'bg-chronos-gold/50', 'bg-chronos-gold/70'].map((c) => (
            <div key={c} className={`w-3 h-3 rounded-sm ${c}`} />
          ))}
          <span className="text-[10px] text-gray-500">높음</span>
        </div>
      </div>
    </div>
  );
}

function RankingTab() {
  return (
    <div className="bg-chronos-card/50 rounded-xl border border-chronos-border/50 overflow-hidden">
      <table className="w-full">
        <thead>
          <tr className="border-b border-chronos-border/50">
            <th className="text-left px-5 py-3 text-xs font-medium text-gray-500">순위</th>
            <th className="text-left px-5 py-3 text-xs font-medium text-gray-500">닉네임</th>
            <th className="text-right px-5 py-3 text-xs font-medium text-gray-500">처치</th>
            <th className="text-right px-5 py-3 text-xs font-medium text-gray-500">참여율</th>
            <th className="text-right px-5 py-3 text-xs font-medium text-gray-500">포인트</th>
            <th className="text-right px-5 py-3 text-xs font-medium text-gray-500">변동</th>
          </tr>
        </thead>
        <tbody>
          {topMembers.map((m, i) => (
            <tr
              key={m.name}
              className="border-b border-chronos-border/30 hover:bg-white/[0.02] transition-colors"
            >
              <td className="px-5 py-3">
                <span className="text-sm">{i < 3 ? medals[i] : `${i + 1}`}</span>
              </td>
              <td className="px-5 py-3">
                <span className="font-medium text-gray-200 text-sm">{m.name}</span>
              </td>
              <td className="px-5 py-3 text-right text-sm text-gray-400">
                {m.kills}회
              </td>
              <td className="px-5 py-3 text-right">
                <div className="flex items-center justify-end gap-2">
                  <div className="w-16 bg-chronos-bg rounded-full h-1.5">
                    <div
                      className="h-full rounded-full bg-chronos-green"
                      style={{ width: `${m.rate}%` }}
                    />
                  </div>
                  <span className="text-sm text-gray-300 w-8 text-right">{m.rate}%</span>
                </div>
              </td>
              <td className="px-5 py-3 text-right">
                <span className="font-semibold text-chronos-gold text-sm">{m.points}</span>
              </td>
              <td className="px-5 py-3 text-right">
                <span className={`text-xs font-medium ${m.change > 0 ? 'text-green-400' : 'text-red-400'}`}>
                  {m.change > 0 ? '▲' : '▼'} {Math.abs(m.change)}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function MiniStat({
  icon,
  label,
  value,
  sub,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  sub: string;
}) {
  return (
    <div className="bg-chronos-card/50 rounded-xl p-4 border border-chronos-border/50">
      <div className="flex items-center gap-2 mb-2">
        <span className="text-chronos-gold">{icon}</span>
        <span className="text-xs text-gray-500">{label}</span>
      </div>
      <p className="text-xl font-bold text-gray-100">{value}</p>
      <p className="text-xs text-gray-500 mt-0.5">{sub}</p>
    </div>
  );
}
