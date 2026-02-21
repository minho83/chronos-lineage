import { Timer, Bot, Users, Bell, Shield, BarChart3 } from 'lucide-react';

const features = [
  {
    icon: Timer,
    title: '실시간 보스 타이머',
    description:
      '젠 타임 자동 계산 및 카운트다운. 남은 시간별 색상 표시로 한눈에 파악.',
  },
  {
    icon: Bot,
    title: '디스코드 봇 연동',
    description:
      '"/컷 보스명" 한 번이면 끝. 처치 시간 기록부터 다음 젠 알림까지 자동.',
  },
  {
    icon: Users,
    title: '참여도 자동 정산',
    description:
      '보스 참여 기록을 자동 추적하고 포인트로 환산. 공정한 분배의 기준.',
  },
  {
    icon: Bell,
    title: '스마트 알림',
    description:
      '젠 10분 전, 5분 전 자동 알림. 멍 발생 시 즉시 보정. 24/7 무중단.',
  },
  {
    icon: Shield,
    title: '혈맹 전용 보안',
    description:
      '디스코드 서버 멤버만 접근 가능. DB 레벨 데이터 격리로 정보 유출 원천 봉쇄.',
  },
  {
    icon: BarChart3,
    title: '통계 & 분석',
    description:
      '보스별 컷 이력, 유저별 참여율, 시간대별 활동 패턴 등 상세 통계 제공.',
  },
];

export function FeatureGrid() {
  return (
    <section id="features" className="py-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            보스 관리에 필요한 <span className="gold-gradient">모든 것</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            디스코드와 웹을 연결하는 올인원 보스 관리 시스템
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="glass-card p-6 hover:border-chronos-gold/30 transition-all duration-300 group"
            >
              <div className="w-12 h-12 rounded-lg bg-chronos-gold/10 flex items-center justify-center mb-4 group-hover:bg-chronos-gold/20 transition-colors">
                <feature.icon size={24} className="text-chronos-gold" />
              </div>
              <h3 className="text-lg font-semibold text-gray-100 mb-2">
                {feature.title}
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
