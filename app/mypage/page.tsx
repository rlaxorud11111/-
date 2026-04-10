export default function Page() {
  return (
    <section className="mx-auto w-full max-w-4xl px-6 py-10">
      <h1 className="text-2xl font-bold">마이페이지</h1>
      <p className="mt-2 text-sm text-slate-600">내 주문 내역을 확인하는 페이지입니다.</p>

      <div className="mt-6 rounded-2xl bg-white p-6 shadow-sm">
        <h2 className="text-lg font-semibold">최근 주문</h2>
        <ul className="mt-4 space-y-3 text-sm text-slate-700">
          <li className="rounded-xl border border-slate-200 p-3">주문 내역이 없습니다.</li>
        </ul>
      </div>
    </section>
  );
}
