"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";

export default function Page() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  const handleLogin = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setMessage(null);

    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      setMessage(error.message);
      setLoading(false);
      return;
    }

    setMessage("로그인 성공");
    router.push("/");
    router.refresh();
  };

  return (
    <section className="mx-auto w-full max-w-md px-6 py-10 text-slate-100">
      <h1 className="text-2xl font-bold text-white">로그인</h1>
      <p className="mt-2 text-sm text-slate-200">운동화 쇼핑몰 로그인 화면입니다.</p>

      <form onSubmit={handleLogin} className="mt-6 space-y-4 rounded-2xl bg-white p-6 shadow-sm">
        <div className="space-y-1">
          <label htmlFor="email" className="text-sm font-semibold text-slate-900">
            이메일
          </label>
          <input
            id="email"
            type="email"
            placeholder="you@example.com"
            className="w-full rounded-xl border border-slate-300 px-3 py-2 text-slate-900 placeholder:text-slate-500"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        <div className="space-y-1">
          <label htmlFor="password" className="text-sm font-semibold text-slate-900">
            비밀번호
          </label>
          <input
            id="password"
            type="password"
            placeholder="********"
            className="w-full rounded-xl border border-slate-300 px-3 py-2 text-slate-900 placeholder:text-slate-500"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-xl bg-slate-900 px-4 py-2 text-sm font-medium text-white disabled:opacity-60"
        >
          {loading ? "로그인 중..." : "로그인"}
        </button>

        {message && <p className="text-sm text-slate-700">{message}</p>}
      </form>

      <p className="mt-4 text-sm text-slate-200">
        회원이 아니신가요?{" "}
        <Link href="/signup" className="font-semibold text-blue-600">
          회원가입
        </Link>
      </p>
    </section>
  );
}
