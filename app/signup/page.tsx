"use client";

import Link from "next/link";
import { useState } from "react";
import { supabase } from "@/lib/supabase";

export default function Page() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  const handleSignup = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setMessage(null);

    const { error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        emailRedirectTo: `${window.location.origin}/login`,
      },
    });

    if (error) {
      setMessage(error.message);
      setLoading(false);
      return;
    }

    setMessage("회원가입 성공! 인증 메일을 확인해주세요. (스팸함도 확인)");
    setLoading(false);
  };

  return (
    <section className="mx-auto w-full max-w-md px-6 py-10 text-slate-100">
      <h1 className="text-2xl font-bold text-white">회원가입</h1>
      <p className="mt-2 text-sm text-slate-200">운동화 쇼핑몰 회원가입 화면입니다.</p>

      <form onSubmit={handleSignup} className="mt-6 space-y-4 rounded-2xl bg-white p-6 shadow-sm">
        <input
          type="email"
          placeholder="이메일"
          className="w-full rounded-xl border border-slate-300 px-3 py-2 text-slate-900 placeholder:text-slate-500"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <input
          type="password"
          placeholder="비밀번호"
          className="w-full rounded-xl border border-slate-300 px-3 py-2 text-slate-900 placeholder:text-slate-500"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-xl bg-slate-900 px-4 py-2 text-sm font-medium text-white disabled:opacity-60"
        >
          {loading ? "회원가입 중..." : "회원가입"}
        </button>

        {message && <p className="text-sm text-slate-700">{message}</p>}
      </form>

      <p className="mt-4 text-sm text-slate-200">
        이미 계정이 있나요?{" "}
        <Link href="/login" className="font-semibold text-blue-600">
          로그인
        </Link>
      </p>
    </section>
  );
}
