'use client';

import React from 'react';
import { useCart } from '@/context/CartContext';
import { Button } from '@/components/ui/Button';
import { X, Minus, Plus, ShoppingBag } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

export function CartDrawer() {
  const { cart, isCartOpen, setIsCartOpen, updateQuantity, removeFromCart, cartTotal } = useCart();

  if (!isCartOpen) return null;

  return (
    <>
      <div 
        className="fixed inset-0 bg-black/50 z-50 transition-opacity"
        onClick={() => setIsCartOpen(false)}
      />
      <div className="fixed inset-y-0 right-0 z-50 w-full md:w-[400px] bg-[var(--color-surface)] shadow-2xl flex flex-col transform transition-transform duration-300 ease-in-out">
        
        <div className="flex items-center justify-between p-6 border-b border-black/5">
          <h2 className="text-xl font-bold text-[var(--color-secondary)] flex items-center gap-2">
            <ShoppingBag className="w-5 h-5" />
            Your Bag
          </h2>
          <button 
            onClick={() => setIsCartOpen(false)}
            className="p-2 hover:bg-black/5 rounded-full transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6">
          {cart.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center text-[var(--color-on-muted)]">
              <ShoppingBag className="w-16 h-16 mb-4 opacity-20" />
              <p className="text-lg mb-2">Your bag is empty.</p>
              <p className="text-sm">Looks like you haven&apos;t added anything yet.</p>
              <Button 
                onClick={() => setIsCartOpen(false)} 
                variant="secondary" 
                className="mt-6 rounded-full"
              >
                Continue Shopping
              </Button>
            </div>
          ) : (
            <div className="space-y-6">
              {cart.map((item) => (
                <div key={item.id} className="flex gap-4">
                  <div className="w-24 h-24 bg-neutral-100 rounded-[12px] relative overflow-hidden flex-shrink-0">
                    <Image src={item.image} alt={item.name} fill className="object-cover" />
                  </div>
                  <div className="flex-1 flex flex-col">
                    <div className="flex justify-between items-start">
                      <h3 className="font-medium text-[var(--color-secondary)] text-sm line-clamp-2 pr-2">{item.name}</h3>
                      <button 
                        onClick={() => removeFromCart(item.id)}
                        className="text-[var(--color-on-muted)] hover:text-[var(--color-error)] transition-colors"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                    <p className="font-semibold text-[var(--color-secondary)] mt-1">
                      ₹{item.price.toLocaleString('en-IN')}
                    </p>
                    <div className="mt-auto flex items-center gap-3">
                      <div className="flex items-center border border-black/10 rounded-full">
                        <button 
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="w-8 h-8 flex items-center justify-center hover:bg-black/5 rounded-l-full transition-colors"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="w-8 text-center text-sm font-medium">{item.quantity}</span>
                        <button 
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="w-8 h-8 flex items-center justify-center hover:bg-black/5 rounded-r-full transition-colors"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {cart.length > 0 && (
          <div className="border-t border-black/5 p-6 bg-[var(--color-background)]">
            <div className="flex justify-between items-center mb-6">
              <span className="font-medium text-[var(--color-secondary)]">Subtotal</span>
              <span className="text-xl font-bold text-[var(--color-secondary)]">
                ₹{cartTotal.toLocaleString('en-IN')}
              </span>
            </div>
            <Link href="/checkout" onClick={() => setIsCartOpen(false)}>
              <Button size="lg" className="w-full rounded-full text-lg shadow-lg">
                Proceed to Checkout
              </Button>
            </Link>
          </div>
        )}

      </div>
    </>
  );
}
