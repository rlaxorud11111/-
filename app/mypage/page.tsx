"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { getOrders, requestReturn, type Order } from "@/lib/orders";

const getShippingLabelClass = (status: Order["shippingStatus"]) => {
  if (status === "배송완료") return "bg-emerald-100 text-emerald-700";
  if (status === "배송중") return "bg-blue-100 text-blue-700";
  if (status === "배송준비중") return "bg-amber-100 text-amber-700";
  return "bg-slate-100 text-slate-700";
};

const resolveStatus = (createdAt: string): Order["shippingStatus"] => {
  const elapsedHours = (Date.now() - new Date(createdAt).getTime()) / (1000 * 60 * 60);

  if (elapsedHours > 72) return "배송완료";
  if (elapsedHours > 24) return "배송중";
  if (elapsedHours > 3) return "배송준비중";
  return "결제완료";
};

export default function Page() {
  const [orders, setOrders] = useState<Order[]>(() => getOrders());

  const normalizedOrders = useMemo(() => {
    return orders.map((order) => ({
      ...order,
      shippingStatus: resolveStatus(order.createdAt),
    }));
  }, [orders]);

  const handleReturnRequest = (orderId: string) => {
    const nextOrders = requestReturn(orderId);
    setOrders(nextOrders);
  };

  const handleTrackDelivery = (order: Order) => {
    alert(`배송상태: ${order.shippingStatus}\n송장번호: ${order.trackingNumber}`);
  };

  return (
    <section className="mx-auto w-full max-w-5xl px-6 py-10">
      <h1 className="text-2xl font-bold text-white">마이페이지</h1>
      <p className="mt-2 text-sm text-slate-200">주문 내역, 배송 조회, 반품 신청을 관리하세요.</p>

      <div className="mt-6 rounded-2xl bg-white p-6 shadow-sm">
        <h2 className="text-lg font-semibold text-slate-900">내 주문 내역</h2>

        {normalizedOrders.length === 0 ? (
          <div className="mt-4 rounded-xl border border-slate-200 p-4 text-sm text-slate-900">
            주문 내역이 없습니다.
            <Link href="/products" className="ml-2 font-semibold text-blue-600">
              상품 보러가기
            </Link>
          </div>
        ) : (
          <ul className="mt-4 space-y-4">
            {normalizedOrders.map((order) => (
              <li key={order.id} className="rounded-xl border border-slate-200 p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="text-sm font-semibold text-slate-900">주문번호 {order.id}</p>
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-semibold ${getShippingLabelClass(
                      order.shippingStatus
                    )}`}
                  >
                    {order.shippingStatus}
                  </span>
                </div>

                <p className="mt-2 text-xs text-slate-900">
                  주문일 {new Date(order.createdAt).toLocaleString("ko-KR")}
                </p>
                <p className="mt-1 text-xs text-slate-900">송장번호 {order.trackingNumber}</p>

                <ul className="mt-3 space-y-2 rounded-lg bg-slate-50 p-3">
                  {order.items.map((item) => (
                    <li key={`${order.id}-${item.id}`} className="text-sm text-slate-900">
                      {item.name} · {item.quantity}개 · ₩{(item.price * item.quantity).toLocaleString("ko-KR")}
                    </li>
                  ))}
                </ul>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                  <p className="text-sm font-semibold text-slate-900">
                    총 {order.totalQuantity}개 · ₩{order.totalPrice.toLocaleString("ko-KR")}
                  </p>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => handleTrackDelivery(order)}
                      className="rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-semibold text-slate-900"
                    >
                      배송조회
                    </button>
                    <button
                      type="button"
                      onClick={() => handleReturnRequest(order.id)}
                      disabled={order.returnRequested}
                      className="rounded-lg border border-red-200 px-3 py-1.5 text-xs font-semibold text-red-500 disabled:opacity-60"
                    >
                      {order.returnRequested ? "반품 신청 완료" : "반품 신청"}
                    </button>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
