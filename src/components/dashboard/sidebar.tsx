'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Timer, Sword, Users, Settings, Shield } from 'lucide-react';
import { cn } from '@/lib/utils/cn';
import { APP_NAME } from '@/lib/constants';

interface SidebarProps {
  slug: string;
  guildName: string;
}

const navItems = [
  { icon: Timer, label: '타이머', path: 'dashboard' },
  { icon: Sword, label: '보스 관리', path: 'bosses' },
  { icon: Users, label: '참여자', path: 'participants' },
  { icon: Settings, label: '설정', path: 'settings' },
];

export function Sidebar({ slug, guildName }: SidebarProps) {
  const pathname = usePathname();

  return (
    <aside className="w-64 bg-chronos-card/50 border-r border-chronos-border min-h-screen p-4 flex flex-col">
      {/* Logo */}
      <Link href="/" className="flex items-center gap-2 px-3 py-2 mb-2">
        <Shield size={20} className="text-chronos-gold" />
        <span className="text-sm font-bold gold-gradient">{APP_NAME}</span>
      </Link>

      {/* Guild name */}
      <div className="px-3 py-2 mb-4">
        <p className="text-xs text-gray-500">혈맹</p>
        <p className="text-sm font-semibold text-gray-200 truncate">{guildName}</p>
      </div>

      {/* Navigation */}
      <nav className="space-y-1 flex-1">
        {navItems.map((item) => {
          const href = `/g/${slug}/${item.path}`;
          const isActive = pathname?.includes(item.path);

          return (
            <Link
              key={item.path}
              href={href}
              className={cn(
                'flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-colors',
                isActive
                  ? 'bg-chronos-gold/10 text-chronos-gold'
                  : 'text-gray-400 hover:text-gray-200 hover:bg-white/5',
              )}
            >
              <item.icon size={18} />
              {item.label}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
