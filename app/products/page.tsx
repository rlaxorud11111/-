import ProductCard from "../components/ProductCard";
import { getProducts } from "@/lib/products";

export default async function Page() {
  const products = await getProducts();

  return (
    <section className="mx-auto w-full max-w-6xl px-6 py-10">
      <h1 className="text-2xl font-bold">운동화 상품 목록</h1>
      <p className="mt-2 text-sm text-slate-600">Supabase products 테이블에서 상품을 불러옵니다.</p>

      {products.length === 0 ? (
        <p className="mt-6 text-sm text-slate-600">등록된 상품이 없습니다.</p>
      ) : (
        <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </section>
  );
}
