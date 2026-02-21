import { Shield, Zap, Clock } from 'lucide-react';
import Link from 'next/link';

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-20 pb-32">
      {/* Background glow effects */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-chronos-gold/5 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-chronos-blue/5 rounded-full blur-3xl" />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 bg-chronos-gold/10 border border-chronos-gold/20 rounded-full px-4 py-1.5 mb-8">
          <Zap size={14} className="text-chronos-gold" />
          <span className="text-sm text-chronos-gold font-medium">
            디스코드 연동 실시간 보스 관리
          </span>
        </div>

        {/* Headline */}
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight mb-6">
          혈맹 보스 관리의
          <br />
          <span className="gold-gradient">새로운 기준</span>
        </h1>

        <p className="text-lg sm:text-xl text-gray-400 max-w-2xl mx-auto mb-10">
          디스코드에서 &quot;/컷&quot; 한 번이면 끝.
          <br />
          보스 젠 타임 자동 계산, 실시간 알림, 참여도 자동 정산까지.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
          <Link href="/login" className="btn-primary text-lg px-8 py-4 flex items-center gap-2">
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
              <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028 14.09 14.09 0 0 0 1.226-1.994.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03z" />
            </svg>
            Discord로 시작하기
          </Link>
          <Link href="#features" className="btn-secondary text-lg px-8 py-4">
            기능 살펴보기
          </Link>
        </div>

        {/* Timer Preview Mockup */}
        <div className="max-w-3xl mx-auto">
          <div className="glass-card p-1 rounded-2xl shadow-2xl shadow-chronos-gold/5">
            <div className="bg-chronos-bg rounded-xl p-6">
              {/* Mock header */}
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <Shield size={20} className="text-chronos-gold" />
                  <span className="font-semibold text-gray-200">최강혈맹</span>
                </div>
                <span className="text-sm text-gray-500">실시간 업데이트</span>
              </div>

              {/* Mock boss timers */}
              <div className="space-y-3">
                <MockTimer name="데스나이트" time="00:04:32" status="imminent" />
                <MockTimer name="바포메트" time="01:23:45" status="soon" />
                <MockTimer name="안타라스" time="05:12:08" status="waiting" />
                <MockTimer name="자이언트웜" time="+00:15:22" status="overdue" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function MockTimer({ name, time, status }: { name: string; time: string; status: string }) {
  const colors: Record<string, string> = {
    imminent: 'text-red-400 border-red-500/30 bg-red-500/5',
    soon: 'text-orange-400 border-orange-500/30 bg-orange-500/5',
    waiting: 'text-green-400 border-green-500/30 bg-green-500/5',
    overdue: 'text-red-500 border-red-500/30 bg-red-500/5',
  };
  const labels: Record<string, string> = {
    imminent: '곧 젠',
    soon: '젠 임박',
    waiting: '대기 중',
    overdue: '멍',
  };

  return (
    <div className={`flex items-center justify-between p-4 rounded-lg border ${colors[status]}`}>
      <div className="flex items-center gap-3">
        <Clock size={16} className="opacity-60" />
        <span className="font-medium text-gray-200">{name}</span>
      </div>
      <div className="flex items-center gap-4">
        <span className="text-xs px-2 py-0.5 rounded-full bg-white/5">
          {labels[status]}
        </span>
        <span className={`font-mono text-lg font-bold ${status === 'imminent' ? 'animate-pulse' : ''}`}>
          {time}
        </span>
      </div>
    </div>
  );
}
