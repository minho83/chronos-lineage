import { Bot } from 'lucide-react';

type CommandMsg = {
  type: 'command';
  user: { name: string; color: string };
  content: string;
};

type FieldsReply = {
  type: 'bot-reply';
  embed: {
    color: string;
    title: string;
    fields: { label: string; value: string }[];
    footer: string;
  };
};

type AlertMsg = {
  type: 'alert';
  embed: {
    color: string;
    title: string;
    description: string;
    mention: string;
  };
};

type RankingReply = {
  type: 'bot-reply';
  embed: {
    color: string;
    title: string;
    ranking: { medal: string; name: string; pts: number; kills: number }[];
    footer: string;
  };
};

type MockMessage = CommandMsg | FieldsReply | AlertMsg | RankingReply;

const mockMessages: MockMessage[] = [
  {
    type: 'command',
    user: { name: '다크세이버', color: 'text-yellow-400' },
    content: '/컷 데스나이트',
  },
  {
    type: 'bot-reply',
    embed: {
      color: 'border-l-chronos-gold',
      title: '데스나이트 처치 완료',
      fields: [
        { label: '다음 젠', value: '05:32:15' },
        { label: '남은 시간', value: '8시간 0분' },
        { label: '처치자', value: '다크세이버' },
      ],
      footer: 'Chronos Lineage Management',
    },
  },
  {
    type: 'alert',
    embed: {
      color: 'border-l-orange-500',
      title: '🔔 바포메트 젠 10분 전',
      description: '08:15:42에 젠 예정입니다.\n준비해주세요!',
      mention: '@here',
    },
  },
  {
    type: 'command',
    user: { name: '블레이드마스터', color: 'text-blue-400' },
    content: '/랭크',
  },
  {
    type: 'bot-reply',
    embed: {
      color: 'border-l-chronos-gold',
      title: '최강혈맹 참여도 랭킹',
      ranking: [
        { medal: '🥇', name: '다크세이버', pts: 847, kills: 156 },
        { medal: '🥈', name: '블레이드마스터', pts: 723, kills: 134 },
        { medal: '🥉', name: '아이스퀸', pts: 691, kills: 128 },
      ],
      footer: 'Chronos Lineage Management',
    },
  },
];

export function PreviewDiscord() {
  return (
    <section className="py-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            디스코드에서 <span className="gold-gradient">바로 사용</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            복잡한 설정 없이 디스코드 채팅창에서 바로 보스를 관리하세요.
            모든 기록이 웹 대시보드와 실시간 동기화됩니다.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {/* Discord Chat Mockup */}
          <div className="glass-card p-1 rounded-2xl shadow-2xl shadow-chronos-gold/5">
            <div className="bg-[#313338] rounded-xl overflow-hidden">
              {/* Discord Header */}
              <div className="flex items-center gap-2 px-4 py-3 border-b border-[#1e1f22] bg-[#2b2d31]">
                <span className="text-gray-400 text-lg">#</span>
                <span className="text-sm font-semibold text-gray-200">보스알림</span>
              </div>

              {/* Messages */}
              <div className="p-4 space-y-4 max-h-[500px] overflow-y-auto">
                {mockMessages.map((msg, i) => (
                  <DiscordMessage key={i} message={msg} />
                ))}
              </div>

              {/* Input */}
              <div className="px-4 pb-4">
                <div className="bg-[#383a40] rounded-lg px-4 py-2.5 flex items-center">
                  <span className="text-gray-500 text-sm">/컷 보스명을 입력하세요...</span>
                </div>
              </div>
            </div>
          </div>

          {/* Command List */}
          <div className="space-y-4">
            <CommandCard
              command="/컷 [보스명]"
              desc="보스 처치를 기록합니다"
              detail="처치 시간과 다음 젠 시간을 자동 계산합니다. 시간을 직접 지정할 수도 있습니다."
              example="/컷 데스나이트 21:32"
            />
            <CommandCard
              command="/타이머"
              desc="전체 보스 젠 타이머를 확인합니다"
              detail="등록된 모든 보스의 남은 시간을 한눈에 볼 수 있습니다. 색상으로 긴급도를 표시합니다."
              example="/타이머"
            />
            <CommandCard
              command="/보스 추가|삭제|목록"
              desc="보스를 관리합니다"
              detail="보스 이름과 젠 주기를 설정하여 추가하거나, 더 이상 사냥하지 않는 보스를 삭제할 수 있습니다."
              example="/보스 추가 커츠 720"
            />
            <CommandCard
              command="/랭크"
              desc="참여도 랭킹을 확인합니다"
              detail="처치 횟수, 참여 포인트 기반 TOP 10 랭킹을 보여줍니다."
              example="/랭크"
            />
            <div className="glass-card p-4 border-chronos-gold/20">
              <div className="flex items-center gap-2 mb-2">
                <Bot size={16} className="text-chronos-gold" />
                <span className="text-sm font-medium text-chronos-gold">자동 알림</span>
              </div>
              <p className="text-xs text-gray-400">
                젠 10분 전, 5분 전에 자동으로 @here 멘션 알림을 전송합니다.
                24시간 무중단으로 보스 타임을 놓치지 않습니다.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function DiscordMessage({ message }: { message: MockMessage }) {
  if (message.type === 'command') {
    return (
      <div className="flex items-start gap-3">
        <div className="w-8 h-8 rounded-full bg-indigo-600 flex items-center justify-center text-xs text-white flex-shrink-0">
          {message.user.name[0]}
        </div>
        <div>
          <div className="flex items-center gap-2">
            <span className={`text-sm font-medium ${message.user.color}`}>{message.user.name}</span>
            <span className="text-[10px] text-gray-500">오늘 21:32</span>
          </div>
          <p className="text-sm text-gray-300 bg-[#383a40] inline-block px-2 py-0.5 rounded mt-0.5">
            {message.content}
          </p>
        </div>
      </div>
    );
  }

  if (message.type === 'alert') {
    return (
      <div className="flex items-start gap-3">
        <div className="w-8 h-8 rounded-full bg-chronos-gold flex items-center justify-center flex-shrink-0">
          <Bot size={16} className="text-chronos-bg" />
        </div>
        <div className="flex-1">
          <div className="flex items-center gap-2">
            <span className="text-sm font-medium text-chronos-gold">Chronos</span>
            <span className="text-[9px] bg-[#5865f2] text-white px-1 rounded text-[10px]">BOT</span>
          </div>
          <p className="text-xs text-[#c9cdfb] mt-0.5">{message.embed.mention}</p>
          <div className={`mt-1 bg-[#2b2d31] rounded border-l-4 ${message.embed.color} p-3 max-w-sm`}>
            <p className="text-sm font-semibold text-gray-100">{message.embed.title}</p>
            <p className="text-xs text-gray-400 mt-1 whitespace-pre-line">{message.embed.description}</p>
          </div>
        </div>
      </div>
    );
  }

  // bot-reply: fields or ranking
  const { embed } = message;

  if ('fields' in embed) {
    return (
      <div className="flex items-start gap-3">
        <div className="w-8 h-8 rounded-full bg-chronos-gold flex items-center justify-center flex-shrink-0">
          <Bot size={16} className="text-chronos-bg" />
        </div>
        <div className="flex-1">
          <div className="flex items-center gap-2">
            <span className="text-sm font-medium text-chronos-gold">Chronos</span>
            <span className="text-[9px] bg-[#5865f2] text-white px-1 rounded text-[10px]">BOT</span>
            <span className="text-[10px] text-gray-500">오늘 21:32</span>
          </div>
          <div className={`mt-1.5 bg-[#2b2d31] rounded border-l-4 ${embed.color} p-3 max-w-sm`}>
            <p className="text-sm font-semibold text-gray-100 mb-2">{embed.title}</p>
            <div className="grid grid-cols-3 gap-2">
              {embed.fields.map((f) => (
                <div key={f.label}>
                  <p className="text-[10px] text-gray-500">{f.label}</p>
                  <p className="text-xs text-gray-300 font-medium">{f.value}</p>
                </div>
              ))}
            </div>
            <p className="text-[10px] text-gray-600 mt-2 border-t border-[#1e1f22] pt-1.5">
              {embed.footer}
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex items-start gap-3">
      <div className="w-8 h-8 rounded-full bg-chronos-gold flex items-center justify-center flex-shrink-0">
        <Bot size={16} className="text-chronos-bg" />
      </div>
      <div className="flex-1">
        <div className="flex items-center gap-2">
          <span className="text-sm font-medium text-chronos-gold">Chronos</span>
          <span className="text-[9px] bg-[#5865f2] text-white px-1 rounded text-[10px]">BOT</span>
        </div>
        <div className={`mt-1.5 bg-[#2b2d31] rounded border-l-4 ${embed.color} p-3 max-w-sm`}>
          <p className="text-sm font-semibold text-gray-100 mb-2">{embed.title}</p>
          <div className="space-y-1">
            {embed.ranking.map((r) => (
              <p key={r.name} className="text-xs text-gray-300">
                {r.medal} <span className="font-medium">{r.name}</span>
                <span className="text-gray-500"> - {r.pts}pt ({r.kills}회 처치)</span>
              </p>
            ))}
          </div>
          <p className="text-[10px] text-gray-600 mt-2 border-t border-[#1e1f22] pt-1.5">
            {embed.footer}
          </p>
        </div>
      </div>
    </div>
  );
}

function CommandCard({
  command,
  desc,
  detail,
  example,
}: {
  command: string;
  desc: string;
  detail: string;
  example: string;
}) {
  return (
    <div className="glass-card p-4 hover:border-chronos-gold/20 transition-all">
      <div className="flex items-center gap-2 mb-1">
        <code className="text-sm font-mono text-chronos-gold bg-chronos-gold/10 px-2 py-0.5 rounded">
          {command}
        </code>
      </div>
      <p className="text-sm text-gray-300 font-medium mb-1">{desc}</p>
      <p className="text-xs text-gray-500 mb-2">{detail}</p>
      <div className="bg-chronos-bg rounded px-2 py-1">
        <code className="text-[11px] text-gray-400">{example}</code>
      </div>
    </div>
  );
}
