import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "MY CLOSET SHOP",
  description: "의류 쇼핑몰 포트폴리오 프로젝트",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-slate-50 text-slate-900">
        <header className="border-b bg-white">
          <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-4">
            <Link href="/" className="inline-flex items-center">
              <Image
                src="/logo-blacksole.svg"
                alt="BLACKSOLE 로고"
                width={160}
                height={32}
                priority
              />
            </Link>
            <nav className="flex items-center gap-4 text-sm font-semibold text-slate-800">
              <Link href="/products" className="transition-colors hover:text-slate-950">
                상품목록
              </Link>
              <Link href="/cart" className="transition-colors hover:text-slate-950">
                장바구니
              </Link>
              <Link href="/mypage" className="transition-colors hover:text-slate-950">
                마이페이지
              </Link>
              <Link href="/login" className="transition-colors hover:text-slate-950">
                로그인
              </Link>
            </nav>
          </div>
        </header>
        <main className="flex-1">{children}</main>
      </body>
    </html>
  );
}
