'use client';

import { signIn } from 'next-auth/react';
import { Shield } from 'lucide-react';
import { APP_NAME } from '@/lib/constants';

export default function LoginPage() {
  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      {/* Background effects */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-96 h-96 bg-chronos-gold/5 rounded-full blur-3xl" />

      <div className="relative glass-card p-8 w-full max-w-sm text-center">
        <div className="flex items-center justify-center gap-2 mb-6">
          <Shield size={32} className="text-chronos-gold" />
          <span className="text-2xl font-bold gold-gradient">{APP_NAME}</span>
        </div>

        <h1 className="text-xl font-semibold text-gray-100 mb-2">
          로그인
        </h1>
        <p className="text-sm text-gray-400 mb-8">
          디스코드 계정으로 로그인하여
          <br />
          혈맹 관리를 시작하세요.
        </p>

        <button
          onClick={() => signIn('discord', { callbackUrl: '/' })}
          className="w-full btn-primary py-3 flex items-center justify-center gap-3 text-base"
        >
          <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
            <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028 14.09 14.09 0 0 0 1.226-1.994.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03z" />
          </svg>
          Discord로 계속하기
        </button>

        <p className="text-xs text-gray-500 mt-6">
          로그인하면 가입한 디스코드 서버 정보를 확인합니다.
          <br />
          등록된 혈맹 서버의 대시보드에만 접근할 수 있습니다.
        </p>
      </div>
    </div>
  );
}
