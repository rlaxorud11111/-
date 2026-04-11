import Link from "next/link";
import { getProductById } from "@/lib/products";

type ProductDetailPageProps = {
  params: Promise<{ id: string }>;
};

const localImageById: Record<number, string> = {
  1: "/products/shose3.png",
  2: "/products/nike.png",
  3: "/products/shose3.png",
  4: "/products/nike.png",
};

export default async function Page({ params }: ProductDetailPageProps) {
  const { id } = await params;
  const productId = Number(id);

  if (Number.isNaN(productId)) {
    return (
      <section className="mx-auto w-full max-w-3xl px-6 py-10">
        <h1 className="text-2xl font-bold">잘못된 상품 경로입니다.</h1>
        <Link href="/products" className="mt-3 inline-flex text-sm font-semibold text-blue-600">
          상품 목록으로 돌아가기
        </Link>
      </section>
    );
  }

  const product = await getProductById(productId);

  if (!product) {
    return (
      <section className="mx-auto w-full max-w-3xl px-6 py-10">
        <h1 className="text-2xl font-bold">상품을 찾을 수 없습니다.</h1>
        <Link href="/products" className="mt-3 inline-flex text-sm font-semibold text-blue-600">
          상품 목록으로 돌아가기
        </Link>
      </section>
    );
  }

  const imageSrc = localImageById[product.id] || product.image_url || "";

  return (
    <section className="mx-auto w-full max-w-3xl px-6 py-10">
      <Link href="/products" className="text-sm font-semibold text-blue-600">
        ← 상품 목록
      </Link>

      <article className="mt-4 rounded-2xl bg-white p-6 text-slate-900 shadow-sm">

        <div className="overflow-hidden rounded-xl bg-white p-3">
          {imageSrc ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={imageSrc} alt={product.name} className="h-[320px] w-full object-contain" />
          ) : (
            <div className="rounded-xl bg-slate-200 py-20 text-center text-sm text-slate-600">이미지 영역</div>
          )}
        </div>
        <h1 className="mt-6 text-2xl font-bold text-slate-900">{product.name}</h1>
        <p className="mt-2 text-sm text-slate-900">{product.description ?? "상품 설명이 없습니다."}</p>
        <p className="mt-4 text-xl font-extrabold text-slate-900">₩{product.price.toLocaleString("ko-KR")}</p>

        <button
          type="button"
          disabled
          className="mt-6 rounded-xl border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-900"
        >
          장바구니 담기
        </button>
      </article>
    </section>
  );
}
