import Link from "next/link";

export default function Page() {
  return (
    <section className="mx-auto w-full max-w-md px-6 py-10">
      <h1 className="text-2xl font-bold">회원가입</h1>
      <p className="mt-2 text-sm text-slate-600">운동화 쇼핑몰 회원가입 화면입니다.</p>

      <form className="mt-6 space-y-4 rounded-2xl bg-white p-6 shadow-sm">
        <input
          type="text"
          placeholder="이름"
          className="w-full rounded-xl border border-slate-300 px-3 py-2"
        />
        <input
          type="email"
          placeholder="이메일"
          className="w-full rounded-xl border border-slate-300 px-3 py-2"
        />
        <input
          type="password"
          placeholder="비밀번호"
          className="w-full rounded-xl border border-slate-300 px-3 py-2"
        />

        <button
          type="button"
          disabled
          className="w-full rounded-xl bg-slate-900 px-4 py-2 text-sm font-medium text-white disabled:opacity-60"
        >
          회원가입 (기능 연결 예정)
        </button>
      </form>

      <p className="mt-4 text-sm text-slate-600">
        이미 계정이 있나요?{" "}
        <Link href="/login" className="font-semibold text-blue-600">
          로그인
        </Link>
      </p>
    </section>
  );
}
