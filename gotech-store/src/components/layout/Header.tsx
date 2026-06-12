'use client';

import Link from 'next/link';
import { ShoppingCart, User, Search, Home } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { useState } from 'react';
import { SearchModal } from '@/components/ui/SearchModal';

export function Header() {
  const { cartCount, setIsCartOpen } = useCart();
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  return (
    <>
      <header className="sticky top-0 z-50 w-full backdrop-blur-md bg-white/70 border-b border-black/5">
        <div className="mx-auto max-w-[1280px] px-[24px] sm:px-[64px] h-20 flex items-center justify-between">
          <Link href="/" className="text-2xl font-bold tracking-tight text-[var(--color-secondary)]">
            GOTECH
          </Link>
          
          <nav className="hidden md:flex gap-8">
            <Link href="/" className="text-sm font-medium hover:text-[var(--color-primary)] transition-colors">Home</Link>
            <Link href="/category/phone" className="text-sm font-medium hover:text-[var(--color-primary)] transition-colors">Phones</Link>
            <Link href="/category/laptop" className="text-sm font-medium hover:text-[var(--color-primary)] transition-colors">Laptops</Link>
            <Link href="/category/smartwatch" className="text-sm font-medium hover:text-[var(--color-primary)] transition-colors">Smartwatches</Link>
          </nav>

          <div className="flex items-center gap-4">
            <Link href="/" className="p-2 text-[var(--color-secondary)] hover:text-[var(--color-primary)] transition-colors md:hidden" aria-label="Home">
              <Home className="w-5 h-5" />
            </Link>
            <button 
              onClick={() => setIsSearchOpen(true)}
              className="p-2 text-[var(--color-secondary)] hover:text-[var(--color-primary)] transition-colors" 
              aria-label="Search"
            >
              <Search className="w-5 h-5" />
            </button>
            <Link href="/account" className="p-2 text-[var(--color-secondary)] hover:text-[var(--color-primary)] transition-colors" aria-label="Account">
              <User className="w-5 h-5" />
            </Link>
            <button 
              onClick={() => setIsCartOpen(true)}
              className="p-2 text-[var(--color-secondary)] hover:text-[var(--color-primary)] transition-colors relative" 
              aria-label="Cart"
            >
              <ShoppingCart className="w-5 h-5" />
              {cartCount > 0 && (
                <span className="absolute top-0 right-0 translate-x-1/4 -translate-y-1/4 bg-[var(--color-primary)] text-white text-[10px] font-bold w-4 h-4 flex items-center justify-center rounded-full">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>
      {/* Render SearchModal OUTSIDE the header so it's not clipped by overflow or stacking context */}
      <SearchModal isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />
    </>
  );
}
