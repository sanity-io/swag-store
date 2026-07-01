import {useEffect, useSyncExternalStore} from 'react';
import {
  addLines,
  ensureCartInitialized,
  getSnapshot,
  removeLines,
  subscribe,
  updateLine,
} from '@/lib/cart-store';

const SERVER_SNAPSHOT = {cart: null, loading: false, initialized: false};

export function useCart() {
  const state = useSyncExternalStore(
    subscribe,
    getSnapshot,
    () => SERVER_SNAPSHOT,
  );

  useEffect(() => {
    ensureCartInitialized();
  }, []);

  return {
    cart: state.cart,
    loading: state.loading,
    addLines,
    updateLine,
    removeLines,
  };
}
