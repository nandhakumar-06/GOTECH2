'use client';

import React from 'react';
import { Button } from '@/components/ui/Button';
import { useCart } from '@/context/CartContext';
import { Product } from '@/lib/data';
import { useRouter } from 'next/navigation';

export function AddToCartButton({ product }: { product: Product }) {
  const { addToCart } = useCart();
  const router = useRouter();

  const handleBuyNow = () => {
    addToCart(product, false);
    router.push('/checkout');
  };

  return (
    <div className="flex gap-4 mb-12">
      <Button 
        onClick={() => addToCart(product)} 
        size="lg" 
        className="flex-1 text-lg group rounded-full"
      >
        Add to Bag
      </Button>
      <Button 
        onClick={handleBuyNow}
        variant="secondary" 
        size="lg" 
        className="px-8 rounded-full"
      >
        Buy Now
      </Button>
    </div>
  );
}
