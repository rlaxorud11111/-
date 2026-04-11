"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import {
  clearCartItems,
  getCartItems,
  removeCartItem,
  type CartItem,
  updateCartItemQuantity,
} from "@/lib/cart";
import { createOrder } from "@/lib/orders";

export default function Page() {
  const [items, setItems] = useState<CartItem[]>(() => getCartItems());
  const [orderDone, setOrderDone] = useState(false);

  const totalPrice = useMemo(() => {
    return items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  }, [items]);

  const totalQuantity = useMemo(() => {
    return items.reduce((sum, item) => sum + item.quantity, 0);
  }, [items]);

  const handleIncrease = (id: number, quantity: number) => {
    const nextItems = updateCartItemQuantity(id, quantity + 1);
    setItems(nextItems);
  };

  const handleDecrease = (id: number, quantity: number) => {
    const nextItems = updateCartItemQuantity(id, quantity - 1);
    setItems(nextItems);
  };

  const handleRemove = (id: number) => {
    const nextItems = removeCartItem(id);
    setItems(nextItems);
  };

  const handleOrder = () => {
    if (items.length === 0) return;

    createOrder(items, totalPrice, totalQuantity);
    clearCartItems();
    setItems([]);
    setOrderDone(true);
  };

  return (
    <section className="mx-auto w-full max-w-5xl px-6 py-10">
      <h1 className="text-2xl font-bold text-white">장바구니</h1>
      <p className="mt-2 text-sm text-slate-200">담아둔 운동화 상품을 확인하고 수량을 조절해보세요.</p>

      {items.length === 0 ? (
        <div className="mt-6 rounded-2xl bg-white p-6 shadow-sm">
          <p className="text-sm text-slate-700">
            {orderDone ? "주문이 완료되었습니다. 감사합니다!" : "장바구니가 비어 있습니다."}
          </p>
          <Link
            href="/products"
            className="mt-4 inline-flex rounded-xl bg-slate-900 px-4 py-2 text-sm font-medium text-white"
          >
            상품 목록으로 이동
          </Link>
        </div>
      ) : (
        <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_300px]">
          <div className="rounded-2xl bg-white p-4 shadow-sm">
            <ul className="divide-y divide-slate-100">
              {items.map((item) => (
                <li key={item.id} className="grid gap-4 py-4 sm:grid-cols-[80px_1fr_auto] sm:items-center">
                  <div className="h-20 w-20 overflow-hidden rounded-xl bg-white p-1">
                    {item.image ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={item.image} alt={item.name} className="h-full w-full object-contain" />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center text-xs text-slate-900">IMG</div>
                    )}
                  </div>

                  <div>
                    <p className="font-semibold text-slate-900">{item.name}</p>
                    <p className="mt-1 text-sm text-slate-900">
                      상품 금액 ₩{item.price.toLocaleString("ko-KR")}
                    </p>
                    <p className="mt-1 text-sm font-semibold text-slate-900">
                      합계 ₩{(item.price * item.quantity).toLocaleString("ko-KR")}
                    </p>
                  </div>

                  <div className="flex flex-col items-end gap-2">
                    <div className="flex items-center rounded-lg border border-slate-300">
                      <button
                        type="button"
                        onClick={() => handleDecrease(item.id, item.quantity)}
                        className="px-3 py-1 text-slate-900 hover:bg-slate-100"
                      >
                        -
                      </button>
                      <span className="min-w-10 text-center text-sm font-semibold">{item.quantity}</span>
                      <button
                        type="button"
                        onClick={() => handleIncrease(item.id, item.quantity)}
                        className="px-3 py-1 text-slate-900 hover:bg-slate-100"
                      >
                        +
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleRemove(item.id)}
                      className="text-xs font-semibold text-red-500 hover:text-red-600"
                    >
                      삭제
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <aside className="h-fit rounded-2xl bg-white p-5 shadow-sm">
            <p className="text-sm text-slate-900">총 상품 수량</p>
            <p className="mt-1 text-lg font-bold text-slate-900">{totalQuantity}개</p>

            <p className="mt-4 text-sm text-slate-900">총 상품 금액</p>
            <p className="mt-1 text-lg font-bold text-slate-900">₩{totalPrice.toLocaleString("ko-KR")}</p>

            <p className="mt-4 text-sm text-slate-900">최종 결제 예상 금액</p>
            <p className="mt-1 text-2xl font-extrabold text-slate-900">
              ₩{totalPrice.toLocaleString("ko-KR")}
            </p>

            <button
              type="button"
              onClick={handleOrder}
              className="mt-6 w-full rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white"
            >
              주문하기
            </button>
          </aside>
        </div>
      )}
    </section>
  );
}
