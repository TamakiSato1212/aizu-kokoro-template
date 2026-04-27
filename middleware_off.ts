// middleware.ts
import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

// 対応する言語のリスト
const locales = ['ja', 'en', 'zh'];
const defaultLocale = 'ja';

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // すでにURLに /ja/ や /en/ が含まれている場合は何もしない
  const pathnameHasLocale = locales.some(
    (locale) => pathname.startsWith(`/${locale}/`) || pathname === `/${locale}`
  );
  if (pathnameHasLocale) return;

  // ブラウザの言語設定を読み取る（簡易版）
  const acceptLanguage = request.headers.get('accept-language') || '';
  let locale = defaultLocale;
  
  if (acceptLanguage.includes('zh')) {
    locale = 'zh';
  } else if (acceptLanguage.includes('en')) {
    locale = 'en';
  }

  // 自動的に該当する言語のURLにリダイレクト（飛ばす）
  request.nextUrl.pathname = `/${locale}${pathname}`;
  return NextResponse.redirect(request.nextUrl);
}

// 案内役を動かす範囲を設定（画像ファイルなどを除外）
export const config = {
  matcher: [
    '/((?!api|_next/static|_next/image|favicon.ico|images).*)',
  ],
};