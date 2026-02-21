// 리니지 기본 보스 목록 (이름, 젠타임 분)
export const DEFAULT_BOSSES = [
  { name: '데스나이트', interval_minutes: 480 },
  { name: '자이언트웜', interval_minutes: 480 },
  { name: '안타라스', interval_minutes: 1440 },
  { name: '바포메트', interval_minutes: 720 },
  { name: '발록', interval_minutes: 720 },
  { name: '커츠', interval_minutes: 720 },
  { name: '아르카', interval_minutes: 720 },
  { name: '그림리퍼', interval_minutes: 480 },
  { name: '드레이크', interval_minutes: 480 },
  { name: '블랙나이트', interval_minutes: 480 },
  { name: '데몬', interval_minutes: 360 },
  { name: '좀비로드', interval_minutes: 360 },
] as const;

export const ALERT_INTERVALS = [10, 5] as const; // 젠 전 알림 시간 (분)

export const POINTS_PER_KILL = 1;
export const POINTS_PER_PARTICIPATION = 1;

export const APP_NAME = 'Chronos';
export const APP_DESCRIPTION = '혈맹 보스 관리의 새로운 기준';
