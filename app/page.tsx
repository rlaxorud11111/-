import Link from "next/link";

export default function Page() {
  return (
    <section className="mx-auto w-full max-w-6xl px-6 py-14">
      <div className="grid gap-8 rounded-3xl border border-slate-800 bg-slate-950 p-8 shadow-2xl lg:grid-cols-2 lg:p-12">
        <div className="flex flex-col justify-center">
          <p className="w-fit rounded-full border border-blue-400/30 bg-blue-500/10 px-3 py-1 text-xs font-semibold tracking-wide text-blue-300">
            PREMIUM SNEAKER CURATION
          </p>

          <h1 className="mt-5 text-4xl font-extrabold leading-tight text-white lg:text-5xl">
            Find Your Next
            <br />
            Signature Pair
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-300">
            한정판과 프리미엄 스니커즈를 한 곳에서 만나는 셀렉트샵.
            <br />
            지금 가장 주목받는 드롭을 가장 먼저 확인해보세요.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/products"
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
            <div className="rounded-xl border border-slate-800 bg-slate-900 px-3 py-3">무료배송</div>
            <div className="rounded-xl border border-slate-800 bg-slate-900 px-3 py-3">정품보장</div>
            <div className="rounded-xl border border-slate-800 bg-slate-900 px-3 py-3">한정판 셀렉션</div>
          </div>
        </div>

        <div className="flex items-center justify-center rounded-2xl border border-slate-800 bg-slate-900/70 p-6">
          <div className="w-full overflow-hidden rounded-2xl border border-slate-700 bg-slate-900">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=1200&q=80"
              alt="대표 운동화 이미지"
              className="h-[360px] w-full object-cover lg:h-[460px]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}