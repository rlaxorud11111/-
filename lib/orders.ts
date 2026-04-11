import type { CartItem } from "@/lib/cart";

export type ShippingStatus = "결제완료" | "배송준비중" | "배송중" | "배송완료";

export type Order = {
  id: string;
  createdAt: string;
  items: CartItem[];
  totalPrice: number;
  totalQuantity: number;
  shippingStatus: ShippingStatus;
  trackingNumber: string;
  returnRequested: boolean;
};

const ORDER_KEY = "orderItems";

export function getOrders(): Order[] {
  if (typeof window === "undefined") return [];

  const raw = window.localStorage.getItem(ORDER_KEY);
  if (!raw) return [];

  try {
    return JSON.parse(raw) as Order[];
  } catch {
    return [];
  }
}

export function saveOrders(orders: Order[]) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(ORDER_KEY, JSON.stringify(orders));
}

export function createOrder(items: CartItem[], totalPrice: number, totalQuantity: number) {
  const orders = getOrders();
  const now = new Date();

  const order: Order = {
    id: `BS-${now.getTime()}`,
    createdAt: now.toISOString(),
    items,
    totalPrice,
    totalQuantity,
    shippingStatus: "결제완료",
    trackingNumber: `TRK${Math.floor(Math.random() * 900000 + 100000)}`,
    returnRequested: false,
  };

  const nextOrders = [order, ...orders];
  saveOrders(nextOrders);
  return order;
}

export function requestReturn(orderId: string) {
  const nextOrders = getOrders().map((order) => {
    if (order.id !== orderId) return order;
    return { ...order, returnRequested: true };
  });

  saveOrders(nextOrders);
  return nextOrders;
}
