export type SpawnStatus = 'unknown' | 'overdue' | 'imminent' | 'soon' | 'waiting';

export function calculateNextSpawn(lastKillAt: Date, intervalMinutes: number): Date {
  return new Date(lastKillAt.getTime() + intervalMinutes * 60 * 1000);
}

export function getSpawnStatus(nextSpawnAt: string | null): SpawnStatus {
  if (!nextSpawnAt) return 'unknown';
  const diff = new Date(nextSpawnAt).getTime() - Date.now();
  if (diff < 0) return 'overdue';
  if (diff < 5 * 60_000) return 'imminent';
  if (diff < 15 * 60_000) return 'soon';
  return 'waiting';
}

export function getStatusColor(status: SpawnStatus): string {
  switch (status) {
    case 'overdue': return 'text-chronos-red';
    case 'imminent': return 'text-chronos-red animate-pulse-urgent';
    case 'soon': return 'text-orange-400';
    case 'waiting': return 'text-chronos-green';
    case 'unknown': return 'text-chronos-muted';
  }
}

export function getStatusLabel(status: SpawnStatus): string {
  switch (status) {
    case 'overdue': return '멍 (젠 초과)';
    case 'imminent': return '곧 젠';
    case 'soon': return '젠 임박';
    case 'waiting': return '대기 중';
    case 'unknown': return '미확인';
  }
}
