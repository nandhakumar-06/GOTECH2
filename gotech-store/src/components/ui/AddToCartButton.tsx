'use client';

import React from 'react';
import { Button } from '@/components/ui/Button';
import { useCart } from '@/context/CartContext';
import { Product } from '@/lib/data';
import Link from 'next/link';

export function AddToCartButton({ product }: { product: Product }) {
  const { addToCart } = useCart();

  return (
    <div className="flex gap-4 mb-12">
      <Button 
        onClick={() => addToCart(product)} 
        size="lg" 
        className="flex-1 text-lg group rounded-full"
      >
        Add to Bag
      </Button>
      <Link href="/checkout">
        <Button variant="secondary" size="lg" className="px-8 rounded-full">
          Buy Now
        </Button>
      </Link>
    </div>
  );
}
