'use client';

import { Countdown } from './countdown';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Swords, Clock } from 'lucide-react';
import { getSpawnStatus, getStatusLabel } from '@/lib/utils/boss-timer';
import { formatKoreanDate, formatMinutesToDuration } from '@/lib/utils/format';
import type { Boss } from '@/lib/types/database';

interface BossTimerCardProps {
  boss: Boss;
  onKill: (boss: Boss) => void;
}

const statusVariant: Record<string, 'danger' | 'warning' | 'success' | 'muted'> = {
  overdue: 'danger',
  imminent: 'danger',
  soon: 'warning',
  waiting: 'success',
  unknown: 'muted',
};

export function BossTimerCard({ boss, onKill }: BossTimerCardProps) {
  const status = getSpawnStatus(boss.next_spawn_at);

  return (
    <div className="glass-card p-5 hover:border-chronos-gold/20 transition-all duration-300">
      <div className="flex items-start justify-between mb-3">
        <div>
          <h3 className="text-lg font-semibold text-gray-100">{boss.name}</h3>
          <div className="flex items-center gap-2 mt-1">
            <Clock size={12} className="text-gray-500" />
            <span className="text-xs text-gray-500">
              젠 주기: {formatMinutesToDuration(boss.interval_minutes)}
            </span>
          </div>
        </div>
        <Badge variant={statusVariant[status]}>{getStatusLabel(status)}</Badge>
      </div>

      {/* Countdown */}
      <div className="flex items-center justify-between mb-4">
        <Countdown targetDate={boss.next_spawn_at} />
      </div>

      {/* Last kill info */}
      <div className="flex items-center justify-between">
        <div className="text-xs text-gray-500">
          {boss.last_kill_at ? (
            <>마지막 컷: {formatKoreanDate(boss.last_kill_at)}</>
          ) : (
            '기록 없음'
          )}
        </div>
        <Button
          variant="secondary"
          size="sm"
          onClick={() => onKill(boss)}
          className="flex items-center gap-1.5"
        >
          <Swords size={14} />
          컷
        </Button>
      </div>
    </div>
  );
}
