import Link from "next/link";

export default function Page() {
  return (
    <section className="mx-auto w-full max-w-6xl px-6 py-12">
      <div className="grid gap-8 rounded-3xl border border-slate-800 bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 p-8 shadow-2xl lg:grid-cols-2 lg:p-12">
        <div className="flex flex-col justify-center">
          <p className="w-fit rounded-full border border-blue-400/30 bg-blue-500/10 px-3 py-1 text-xs font-semibold tracking-wide text-blue-300">
            BLACKSOLE SIGNATURE DROP
          </p>

          <h1 className="mt-5 text-4xl font-extrabold leading-tight text-white lg:text-5xl">
            오늘의 시그니처 스니커즈,
            <br />
            BLACKSOLE에서 발견하세요
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-300">
            인기 모델부터 한정판까지, 프리미엄 스니커즈를 한곳에서 비교하고
            가장 잘 맞는 한 켤레를 선택해보세요.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/products/1"
              className="rounded-xl bg-white px-5 py-3 text-sm font-semibold text-slate-900 transition hover:bg-slate-200"
            >
              상품 보러가기
            </Link>
            <Link
              href="/products"
              className="rounded-xl border border-slate-600 px-5 py-3 text-sm font-semibold text-slate-100 transition hover:border-slate-300 hover:text-white"
            >
              신규 드롭 보기
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-3 gap-3 text-center text-xs font-medium text-slate-200">
            <div className="rounded-xl border border-slate-700 bg-slate-900/70 px-3 py-3">무료배송</div>
            <div className="rounded-xl border border-slate-700 bg-slate-900/70 px-3 py-3">정품보장</div>
            <div className="rounded-xl border border-slate-700 bg-slate-900/70 px-3 py-3">신규드롭 알림</div>
          </div>
        </div>

        <Link
          href="/products/1"
          className="group flex items-center justify-center rounded-2xl border border-slate-800 bg-slate-900/50 p-6 transition hover:border-slate-500"
        >
          <div className="w-full overflow-hidden rounded-2xl border border-slate-700 bg-slate-900">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=1200&q=80"
              alt="대표 운동화 이미지"
              className="h-[360px] w-full object-cover transition duration-300 group-hover:scale-105 lg:h-[460px]"
            />
          </div>
        </Link>
      </div>
    </section>
  );
}
