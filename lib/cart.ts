export type CartItem = {
  id: number;
  name: string;
  price: number;
  image: string;
  quantity: number;
};

const CART_KEY = "cartItems";

export function getCartItems(): CartItem[] {
  if (typeof window === "undefined") return [];

  const raw = window.localStorage.getItem(CART_KEY);
  if (!raw) return [];

  try {
    return JSON.parse(raw) as CartItem[];
  } catch {
    return [];
  }
}

export function saveCartItems(items: CartItem[]) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(CART_KEY, JSON.stringify(items));
}

export function addCartItem(item: Omit<CartItem, "quantity">) {
  const items = getCartItems();
  const found = items.find((cartItem) => cartItem.id === item.id);

  if (found) {
    found.quantity += 1;
  } else {
    items.push({ ...item, quantity: 1 });
  }

  saveCartItems(items);
  return items;
}

export function updateCartItemQuantity(id: number, nextQuantity: number) {
  const items = getCartItems().map((item) => {
    if (item.id !== id) return item;
    return { ...item, quantity: Math.max(1, nextQuantity) };
  });

  saveCartItems(items);
  return items;
}

export function removeCartItem(id: number) {
  const items = getCartItems().filter((item) => item.id !== id);
  saveCartItems(items);
  return items;
}

export function clearCartItems() {
  saveCartItems([]);
  return [] as CartItem[];
}
