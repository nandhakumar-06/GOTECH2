'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Search, X } from 'lucide-react';
import { products } from '@/lib/data';
import Image from 'next/image';
import Link from 'next/link';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function SearchModal({ isOpen, onClose }: SearchModalProps) {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  const handleClose = useCallback(() => {
    setQuery('');
    onClose();
  }, [onClose]);

  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    if (e.key === 'Escape') handleClose();
  }, [handleClose]);

  useEffect(() => {
    if (isOpen) {
      // Small delay to ensure the DOM is painted before focusing
      const timer = setTimeout(() => inputRef.current?.focus(), 100);
      document.body.style.overflow = 'hidden';
      document.addEventListener('keydown', handleKeyDown);
      return () => {
        clearTimeout(timer);
        document.body.style.overflow = 'unset';
        document.removeEventListener('keydown', handleKeyDown);
      };
    }
  }, [isOpen, handleKeyDown]);

  if (!isOpen) return null;

  const searchResults = query.trim() === '' 
    ? [] 
    : products.filter(product => 
        product.name.toLowerCase().includes(query.toLowerCase()) ||
        product.category.toLowerCase().includes(query.toLowerCase()) ||
        product.description.toLowerCase().includes(query.toLowerCase())
      ).slice(0, 8);

  return (
    <div 
      className="fixed inset-0 flex flex-col pt-[10vh] px-4"
      style={{ zIndex: 9999 }}
    >
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black/60 backdrop-blur-md"
        style={{ zIndex: 9999 }}
        onClick={handleClose}
      />
      
      {/* Search Container */}
      <div 
        className="relative w-full max-w-3xl mx-auto bg-white rounded-[24px] shadow-2xl overflow-hidden"
        style={{ zIndex: 10000 }}
      >
        <div className="flex items-center px-6 py-4 border-b border-black/5">
          <Search className="w-6 h-6 text-[var(--color-on-muted)] mr-4 flex-shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search products, categories..."
            className="flex-1 bg-transparent text-xl font-medium text-[var(--color-secondary)] placeholder-[var(--color-on-muted)] focus:outline-none"
          />
          <button 
            onClick={handleClose}
            className="p-2 ml-4 text-[var(--color-on-muted)] hover:text-[var(--color-primary)] hover:bg-black/5 rounded-full transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Results */}
        {query.trim() !== '' && (
          <div className="max-h-[60vh] overflow-y-auto p-4 bg-[var(--color-surface)]">
            {searchResults.length > 0 ? (
              <div className="space-y-2">
                <h3 className="text-sm font-semibold text-[var(--color-on-muted)] px-2 mb-3 uppercase tracking-wider">Products</h3>
                {searchResults.map((product) => (
                  <Link 
                    key={product.id} 
                    href={`/product/${product.id}`}
                    onClick={handleClose}
                    className="flex items-center gap-4 p-3 rounded-[12px] hover:bg-black/5 transition-colors group"
                  >
                    <div className="w-16 h-16 bg-neutral-100 rounded-[8px] relative overflow-hidden flex-shrink-0">
                      <Image src={product.image} alt={product.name} fill className="object-cover" />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-semibold text-[var(--color-secondary)] group-hover:text-[var(--color-primary)] transition-colors">
                        {product.name}
                      </h4>
                      <p className="text-sm text-[var(--color-on-muted)] line-clamp-1">{product.description}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-medium text-[var(--color-secondary)]">₹{product.price.toLocaleString('en-IN')}</p>
                    </div>
                  </Link>
                ))}
              </div>
            ) : (
              <div className="py-12 text-center text-[var(--color-on-muted)]">
                <p className="text-lg">No results found for &quot;{query}&quot;</p>
                <p className="text-sm mt-1">Try searching for a different term or category.</p>
              </div>
            )}
          </div>
        )}

        {/* Empty state when no query yet */}
        {query.trim() === '' && (
          <div className="p-6 text-center text-[var(--color-on-muted)]">
            <p className="text-sm">Start typing to search across all products...</p>
          </div>
        )}
      </div>
    </div>
  );
}
