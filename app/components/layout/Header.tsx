"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

export default function Header() {
  const [userEmail, setUserEmail] = useState<string | null>(null);

  useEffect(() => {
    const loadUser = async () => {
      const {
        data: { user },
      } = await supabase.auth.getUser();
      setUserEmail(user?.email ?? null);
    };

    loadUser();

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setUserEmail(session?.user?.email ?? null);
    });

    return () => {
      subscription.unsubscribe();
    };
  }, []);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    window.location.href = "/";
  };

  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-4">
        <Link href="/" className="text-lg font-extrabold tracking-wide text-slate-900">
          BLACKSOLE
        </Link>

        <nav className="flex items-center gap-4 text-sm font-semibold text-slate-900">
          <Link href="/products" className="transition-colors hover:text-slate-900">
            상품목록
          </Link>
          <Link href="/cart" className="transition-colors hover:text-slate-900">
            장바구니
          </Link>
          <Link href="/mypage" className="transition-colors hover:text-slate-900">
            마이페이지
          </Link>

          {userEmail ? (
            <>
              <span className="text-xs text-slate-900">{userEmail}</span>
              <button
                type="button"
                onClick={handleLogout}
                className="rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-semibold text-slate-900 hover:bg-slate-100"
              >
                로그아웃
              </button>
            </>
          ) : (
            <Link href="/login" className="transition-colors hover:text-slate-900">
              로그인
            </Link>
          )}
        </nav>
      </div>
    </header>
  );
}
