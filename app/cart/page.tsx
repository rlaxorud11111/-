import Link from "next/link";

export default function Page() {
  return (
    <section className="mx-auto w-full max-w-4xl px-6 py-10">
      <h1 className="text-2xl font-bold">장바구니</h1>
      <p className="mt-2 text-sm text-slate-600">담아둔 운동화 상품을 확인하는 페이지입니다.</p>

      <div className="mt-6 rounded-2xl bg-white p-6 shadow-sm">
        <p className="text-sm text-slate-600">현재 장바구니에 상품이 없습니다.</p>
        <Link
          href="/products"
          className="mt-4 inline-flex rounded-xl bg-slate-900 px-4 py-2 text-sm font-medium text-white"
        >
          상품 목록으로 이동
        </Link>
      </div>
    </section>
  );
}
