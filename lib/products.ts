import { supabase } from "./supabase";
import type { Product } from "@/app/types/product";

export async function getProducts() {
  const { data, error } = await supabase
    .from("products")
    .select("id, name, price, description, category, image_url")
    .order("id", { ascending: true });

  if (error) {
    throw new Error(`상품 목록 조회 실패: ${error.message}`);
  }

  return (data ?? []) as Product[];
}

export async function getProductById(id: number) {
  const { data, error } = await supabase
    .from("products")
    .select("id, name, price, description, category, image_url")
    .eq("id", id)
    .single();

  if (error) {
    return null;
  }

  return data as Product;
}
