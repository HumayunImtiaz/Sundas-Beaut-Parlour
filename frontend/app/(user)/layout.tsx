import type { ReactNode } from 'react';
import { CartProvider } from '../providers/CartProvider';
import { Footer } from './components/Footer';

export default function UserLayout({ children }: { children: ReactNode }) {
  return (
    <CartProvider>
      {children}
      <Footer />
    </CartProvider>
  );
}
