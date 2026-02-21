'use client';

import { useState } from 'react';
import { useBossTimers } from '@/hooks/use-boss-timers';
import { BossTimerCard } from './boss-timer-card';
import { KillDialog } from './kill-dialog';
import type { Boss } from '@/lib/types/database';

interface BossTimerListProps {
  guildId: string;
  initialBosses: Boss[];
}

export function BossTimerList({ guildId, initialBosses }: BossTimerListProps) {
  const { bosses } = useBossTimers(guildId, initialBosses);
  const [killTarget, setKillTarget] = useState<Boss | null>(null);

  if (bosses.length === 0) {
    return (
      <div className="text-center py-16">
        <p className="text-gray-400 text-lg mb-2">등록된 보스가 없습니다</p>
        <p className="text-gray-500 text-sm">
          보스 관리 페이지에서 보스를 추가하거나, 디스코드에서 /보스 추가 명령어를 사용하세요.
        </p>
      </div>
    );
  }

  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {bosses.map((boss) => (
          <BossTimerCard
            key={boss.id}
            boss={boss}
            onKill={setKillTarget}
          />
        ))}
      </div>

      <KillDialog
        boss={killTarget}
        guildId={guildId}
        onClose={() => setKillTarget(null)}
      />
    </>
  );
}
