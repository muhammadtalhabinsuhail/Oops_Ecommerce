import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react';
import { toast } from 'sonner';
import { api } from '../lib/apis';
import { getSessionId } from '../lib/session';
import type { Cart } from '@/lib/types';

const EMPTY_CART: Cart = { cartId: 0, items: [], itemCount: 0, subtotal: 0, originalSubtotal: 0, discount: 0 };

interface CartContextValue {
  cart: Cart;
  loading: boolean;
  /** True only while this specific product is mid-request — lets a single
   * "Add to Cart" button show its own spinner without disabling every
   * button on the page. */
  isMutating: (productId: number) => boolean;
  refreshCart: () => Promise<void>;
  addToCart: (productId: number, quantity?: number) => Promise<boolean>;
  updateQuantity: (productId: number, quantity: number) => Promise<void>;
  removeItem: (productId: number) => Promise<void>;
  clearCart: () => Promise<void>;
}

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<Cart>(EMPTY_CART);
  const [loading, setLoading] = useState(true);
  const [mutatingIds, setMutatingIds] = useState<Set<number>>(new Set());

  const refreshCart = useCallback(async () => {
    const sessionId = getSessionId();
    const res = await api.get<Cart>(`/home/cart?sessionId=${encodeURIComponent(sessionId)}`, false);
    if (res.success && res.data) setCart(res.data);
    setLoading(false);
  }, []);

  useEffect(() => { refreshCart(); }, [refreshCart]);

  const withMutation = async (productId: number, fn: () => Promise<void>) => {
    setMutatingIds(prev => new Set(prev).add(productId));
    try {
      await fn();
    } finally {
      setMutatingIds(prev => { const next = new Set(prev); next.delete(productId); return next; });
    }
  };



 

  const addToCart = useCallback(async (productId: number, quantity = 1) => {
    let ok = false;
    await withMutation(productId, async () => {
      const res = await api.post<Cart>('/home/cart/add', { sessionId: getSessionId(), productId, quantity });
      if (res.success && res.data) {
        setCart(res.data);
        toast.success(res.message || 'Added to cart!');
        ok = true;
      }
    });
    return ok;
  }, []);

  const updateQuantity = useCallback(async (productId: number, quantity: number) => {
    await withMutation(productId, async () => {
      const res = await api.put<Cart>('/home/cart/update', { sessionId: getSessionId(), productId, quantity });
      if (res.success && res.data) setCart(res.data);
    });
  }, []);

  const removeItem = useCallback(async (productId: number) => {
    await withMutation(productId, async () => {
      const sessionId = getSessionId();
      const res = await api.del<Cart>(`/home/cart/remove?sessionId=${encodeURIComponent(sessionId)}&productId=${productId}`);
      if (res.success && res.data) {
        setCart(res.data);
        toast.success(res.message || 'Item removed from cart');
      }
    });
  }, []);

  const clearCart = useCallback(async () => {
    const sessionId = getSessionId();
    const res = await api.del<Cart>(`/home/cart/clear?sessionId=${encodeURIComponent(sessionId)}`);
    if (res.success && res.data) setCart(res.data);
  }, []);

  const isMutating = (productId: number) => mutatingIds.has(productId);

  return (
    <CartContext.Provider value={{ cart, loading, isMutating, refreshCart, addToCart, updateQuantity, removeItem, clearCart }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within a CartProvider');
  return ctx;
}
