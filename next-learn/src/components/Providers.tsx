'use client';

import type { ReactNode } from 'react';
import { AuthProvider } from '@/context/AuthContext';
import { HistoryProvider } from '@/context/HistoryContext';
import { CartProvider } from '@/context/CartContext';

export function Providers({ children }: { children: ReactNode }) {
  return (
    <AuthProvider>
      <HistoryProvider>
        <CartProvider>{children}</CartProvider>
      </HistoryProvider>
    </AuthProvider>
  );
}
