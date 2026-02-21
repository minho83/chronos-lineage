import Link from 'next/link';
import { Shield } from 'lucide-react';
import { APP_NAME } from '@/lib/constants';

export default function LandingLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Navbar */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-chronos-bg/80 backdrop-blur-md border-b border-chronos-border/50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link href="/" className="flex items-center gap-2">
              <Shield size={24} className="text-chronos-gold" />
              <span className="text-lg font-bold gold-gradient">{APP_NAME}</span>
            </Link>

            <nav className="hidden sm:flex items-center gap-8">
              <Link href="#features" className="text-sm text-gray-400 hover:text-gray-200 transition-colors">
                기능
              </Link>
              <Link href="#pricing" className="text-sm text-gray-400 hover:text-gray-200 transition-colors">
                요금제
              </Link>
            </nav>

            <Link href="/login" className="btn-primary text-sm px-4 py-2">
              시작하기
            </Link>
          </div>
        </div>
      </header>

      {/* Content */}
      <main className="flex-1 pt-16">
        {children}
      </main>

      {/* Footer */}
      <footer className="border-t border-chronos-border/50 py-8">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <Shield size={18} className="text-chronos-gold" />
              <span className="text-sm font-medium text-gray-400">{APP_NAME}</span>
            </div>
            <p className="text-sm text-gray-500">
              &copy; 2026 {APP_NAME}. 혈맹 보스 관리의 새로운 기준.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
