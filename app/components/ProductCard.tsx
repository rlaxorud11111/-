import Link from "next/link";
import type { Product } from "../types/product";

type ProductCardProps = {
  product: Product;
};

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <article className="overflow-hidden rounded-2xl border border-slate-800 bg-slate-900 shadow-lg">
      <div className="aspect-[4/3] w-full bg-slate-800">
        {product.image_url ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={product.image_url} alt={product.name} className="h-full w-full object-cover" />
        ) : (
          <div className="flex h-full items-center justify-center text-sm text-slate-400">NO IMAGE</div>
        )}
      </div>

      <div className="space-y-3 p-5">
        <p className="text-xs font-semibold uppercase tracking-wide text-blue-400">
          {product.category ?? "SNEAKERS"}
        </p>
        <h3 className="text-lg font-bold text-slate-100">{product.name}</h3>
        <p className="line-clamp-2 text-sm text-slate-300">
          {product.description ?? "상품 설명이 없습니다."}
        </p>
        <p className="text-xl font-extrabold text-white">₩{product.price.toLocaleString("ko-KR")}</p>

        <div className="pt-2">
          <Link
            href={`/products/${product.id}`}
            className="inline-flex w-full items-center justify-center rounded-xl bg-white px-4 py-2 text-sm font-semibold text-slate-900 transition hover:bg-slate-200"
          >
            상세 보기
          </Link>
        </div>
      </div>
    </article>
  );
}
