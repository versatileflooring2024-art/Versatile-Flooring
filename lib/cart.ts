export interface CartItem {
  slug: string;
  name: string;
  image: string;
  price: number;
  quantity: number;
  variantLabel?: string;
  variantPrice?: number;
}

const STORAGE_KEY = "heritage-floors-cart";

export function getCart(): CartItem[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as CartItem[]) : [];
  } catch {
    return [];
  }
}

export function saveCart(items: CartItem[]): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
}

export function addToCart(item: CartItem): CartItem[] {
  const cart = getCart();
  const idx = cart.findIndex(
    (i) => i.slug === item.slug && i.variantLabel === item.variantLabel,
  );
  if (idx >= 0) {
    cart[idx].quantity += item.quantity;
  } else {
    cart.push(item);
  }
  saveCart(cart);
  return cart;
}

export function removeFromCart(slug: string, variantLabel?: string): CartItem[] {
  const cart = getCart().filter(
    (i) => !(i.slug === slug && i.variantLabel === variantLabel),
  );
  saveCart(cart);
  return cart;
}

export function updateQuantity(slug: string, quantity: number, variantLabel?: string): CartItem[] {
  const cart = getCart();
  const item = cart.find(
    (i) => i.slug === slug && i.variantLabel === variantLabel,
  );
  if (item) {
    item.quantity = Math.max(1, quantity);
    saveCart(cart);
  }
  return cart;
}

export function clearCart(): void {
  if (typeof window === "undefined") return;
  localStorage.removeItem(STORAGE_KEY);
}

export function cartTotal(items: CartItem[]): number {
  return items.reduce(
    (sum, i) => sum + (i.variantPrice ?? i.price) * i.quantity,
    0,
  );
}

export function cartCount(items: CartItem[]): number {
  return items.reduce((sum, i) => sum + i.quantity, 0);
}
