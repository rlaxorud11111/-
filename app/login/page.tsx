import Link from "next/link";

export default function Page() {
  return (
    <section className="mx-auto w-full max-w-md px-6 py-10">
      <h1 className="text-2xl font-bold">로그인</h1>
      <p className="mt-2 text-sm text-slate-600">운동화 쇼핑몰 로그인 화면입니다.</p>

      <form className="mt-6 space-y-4 rounded-2xl bg-white p-6 shadow-sm">
        <div className="space-y-1">
          <label htmlFor="email" className="text-sm font-medium">
            이메일
          </label>
          <input
            id="email"
            type="email"
            placeholder="you@example.com"
            className="w-full rounded-xl border border-slate-300 px-3 py-2"
          />
        </div>

        <div className="space-y-1">
          <label htmlFor="password" className="text-sm font-medium">
            비밀번호
          </label>
          <input
            id="password"
            type="password"
            placeholder="********"
            className="w-full rounded-xl border border-slate-300 px-3 py-2"
          />
        </div>

        <button
          type="button"
          disabled
          className="w-full rounded-xl bg-slate-900 px-4 py-2 text-sm font-medium text-white disabled:opacity-60"
        >
          로그인 (기능 연결 예정)
        </button>
      </form>

      <p className="mt-4 text-sm text-slate-600">
        회원이 아니신가요?{" "}
        <Link href="/signup" className="font-semibold text-blue-600">
          회원가입
        </Link>
      </p>
    </section>
  );
}
