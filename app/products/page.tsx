"use client";

import Link from "next/link";
import { useMemo } from "react";
import { useSearchParams } from "next/navigation";
import { addCartItem } from "@/lib/cart";

const products = [
  {
    id: 1,
    name: "Nike Air Max 97",
    description: "데일리룩에 잘 어울리는 대표 스니커즈. 세련된 실루엣의 베스트 모델",
    price: "₩189,000",
    popularity: 98,
    views: 12450,
    image: "/products/shose3.png",
  },
  {
    id: 2,
    name: "New Balance 2002R",
    description: "안정적인 쿠셔닝과 고급스러운 컬러감으로 인기 높은 프리미엄 라인",
    price: "₩179,000",
    popularity: 95,
    views: 10320,
    image: "/products/nike.png",
  },
  {
    id: 3,
    name: "Adidas Samba OG",
    description: "깔끔하고 클래식한 디자인으로 다양한 코디에 어울리는 스테디셀러",
    price: "₩139,000",
    popularity: 92,
    views: 14110,
    image: "/products/shose3.png",
  },
  {
    id: 4,
    name: "Asics Gel-Kayano",
    description: "편안한 착화감과 기능성으로 러닝과 일상 모두에 적합한 모델",
    price: "₩199,000",
    popularity: 90,
    views: 8920,
    image: "/products/nike.png",
  },
];

export default function Page() {
  const searchParams = useSearchParams();
  const sort = searchParams.get("sort") === "views" ? "views" : "recommend";

  const sortedProducts = useMemo(() => {
    return [...products].sort((a, b) => {
      if (sort === "views") {
        return b.views - a.views;
      }
      return b.popularity - a.popularity;
    });
  }, [sort]);

  const handleAddToCart = (product: (typeof products)[number]) => {
    addCartItem({
      id: product.id,
      name: product.name,
      price: Number(product.price.replace(/[^0-9]/g, "")),
      image: product.image,
    });

    alert("장바구니에 담았습니다.");
  };

  return (
    <section className="bg-[#10141c]">
      <div className="mx-auto max-w-6xl px-4 py-10">
        <Link href="/" className="mb-6 inline-flex font-medium text-blue-400 hover:text-blue-300">
          ← 홈으로
        </Link>

        <div className="mb-6 flex items-center justify-between gap-3">
          <h1 className="text-2xl font-bold text-slate-100">상품 목록</h1>
          <div className="flex items-center gap-2">
            <Link
              href="/products?sort=recommend"
              className={`rounded-lg px-3 py-2 text-sm font-semibold ${
                sort === "recommend"
                  ? "bg-slate-700 text-white"
                  : "border border-slate-500 text-slate-200 hover:bg-slate-800"
              }`}
            >
              추천순
            </Link>
            <Link
              href="/products?sort=views"
              className={`rounded-lg px-3 py-2 text-sm font-semibold ${
                sort === "views"
                  ? "bg-slate-700 text-white"
                  : "border border-slate-500 text-slate-200 hover:bg-slate-800"
              }`}
            >
              조회수순
            </Link>
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {sortedProducts.map((product, index) => (
            <article key={product.id} className="rounded-2xl bg-slate-50 p-4 shadow-sm">
              <div className="grid gap-6 sm:grid-cols-2">
                <div className="overflow-hidden rounded-2xl bg-white p-2">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={product.image} alt={product.name} className="h-[220px] w-full object-contain" />
                </div>

                <div className="flex flex-col justify-center">
                  <p className="text-sm font-medium text-slate-500">BEST #{index + 1}</p>
                  <h2 className="mt-2 text-2xl font-bold text-slate-900">{product.name}</h2>
                  <p className="mt-3 text-sm leading-6 text-slate-600">{product.description}</p>

                  <div className="mt-4">
                    <p className="text-sm text-slate-500">가격</p>
                    <p className="mt-1 text-2xl font-extrabold text-slate-900">{product.price}</p>
                  </div>

                  <p className="mt-2 text-xs text-slate-500">
                    추천수 {product.popularity} · 조회수 {product.views.toLocaleString("ko-KR")}
                  </p>

                  <div className="mt-6 flex gap-3">
                    <button
                      onClick={() => handleAddToCart(product)}
                      className="rounded-xl bg-slate-700 px-5 py-2.5 text-sm font-semibold text-white transition hover:opacity-90"
                    >
                      장바구니 담기
                    </button>
                    <Link
                      href={`/products/${product.id}`}
                      className="rounded-xl border border-slate-300 px-5 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-100"
                    >
                      상세 보기
                    </Link>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}


