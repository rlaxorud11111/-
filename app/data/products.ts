import type { Product } from "../types/product";

export const mockProducts: Product[] = [
  {
    id: 1,
    name: "데일리 반팔 티셔츠",
    price: 19000,
    description: "매일 입기 좋은 기본 티셔츠",
    category: "TOP",
    image_url: null,
  },
  {
    id: 2,
    name: "와이드 데님 팬츠",
    price: 39000,
    description: "편하게 입는 트렌디한 와이드핏",
    category: "PANTS",
    image_url: null,
  },
  {
    id: 3,
    name: "캐주얼 스니커즈",
    price: 59000,
    description: "어디에나 잘 어울리는 데일리 신발",
    category: "SHOES",
    image_url: null,
  },
  {
    id: 4,
    name: "미니 크로스백",
    price: 29000,
    description: "가볍게 들고 다니는 포인트 백",
    category: "BAG",
    image_url: null,
  },
];

export function getProductById(id: number) {
  return mockProducts.find((product) => product.id === id);
}
