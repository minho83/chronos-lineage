import { NextRequest, NextResponse } from 'next/server';

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // API, static, auth 라우트는 통과
  if (
    pathname.startsWith('/api/') ||
    pathname.startsWith('/_next/') ||
    pathname.startsWith('/favicon') ||
    pathname.startsWith('/login')
  ) {
    return NextResponse.next();
  }

  const hostname = request.headers.get('host') || '';

  // 프로덕션: 서브도메인 추출 (예: my-clan.chronos.site)
  // 개발: /g/[slug]/ 경로 패턴 사용
  let slug: string | null = null;

  // 서브도메인 체크 (프로덕션)
  const appDomain = process.env.NEXT_PUBLIC_APP_URL
    ? new URL(process.env.NEXT_PUBLIC_APP_URL).hostname
    : 'localhost';

  if (hostname !== appDomain && !hostname.startsWith('localhost')) {
    const parts = hostname.split('.');
    if (parts.length >= 3) {
      slug = parts[0];
    }
  }

  // 경로 기반 체크 (개발)
  const pathMatch = pathname.match(/^\/g\/([^/]+)/);
  if (pathMatch) {
    slug = pathMatch[1];
  }

  if (slug) {
    // 길드 슬러그를 헤더에 설정
    const response = NextResponse.next();
    response.headers.set('x-guild-slug', slug);
    return response;
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico).*)'],
};
