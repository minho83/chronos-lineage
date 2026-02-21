'use client';

import { useState } from 'react';
import { Dialog } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import type { Boss } from '@/lib/types/database';

interface KillDialogProps {
  boss: Boss | null;
  guildId: string;
  onClose: () => void;
}

export function KillDialog({ boss, guildId, onClose }: KillDialogProps) {
  const [killTime, setKillTime] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async () => {
    if (!boss) return;
    setIsSubmitting(true);

    try {
      const killedAt = killTime
        ? new Date(`${new Date().toISOString().split('T')[0]}T${killTime}:00`)
        : new Date();

      const res = await fetch('/api/kills', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          boss_id: boss.id,
          guild_id: guildId,
          killed_at: killedAt.toISOString(),
        }),
      });

      if (res.ok) {
        onClose();
        setKillTime('');
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Dialog
      open={!!boss}
      onClose={onClose}
      title={boss ? `${boss.name} 처치 기록` : ''}
    >
      <div className="space-y-4">
        <p className="text-sm text-gray-400">
          처치 시간을 입력하세요. 비워두면 현재 시간으로 기록됩니다.
        </p>

        <Input
          id="kill-time"
          label="처치 시간"
          type="time"
          value={killTime}
          onChange={(e) => setKillTime(e.target.value)}
          placeholder="HH:MM"
        />

        <div className="flex gap-3 pt-2">
          <Button
            variant="secondary"
            onClick={onClose}
            className="flex-1"
          >
            취소
          </Button>
          <Button
            variant="primary"
            onClick={handleSubmit}
            disabled={isSubmitting}
            className="flex-1"
          >
            {isSubmitting ? '기록 중...' : '컷 기록'}
          </Button>
        </div>
      </div>
    </Dialog>
  );
}
