import Link from "next/link";
import Image from "next/image";
import { ShieldCheck, Truck, RotateCcw } from "lucide-react";
import { getProductById } from "@/lib/data";
import { notFound } from "next/navigation";
import { AddToCartButton } from "@/components/ui/AddToCartButton";

export default async function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = await params;
  const product = getProductById(resolvedParams.id);

  if (!product) {
    notFound();
  }

  const categoryName = product.category.charAt(0).toUpperCase() + product.category.slice(1);

  return (
    <div className="w-full flex-1 bg-[var(--color-background)]">
      <div className="mx-auto max-w-[1280px] px-[24px] sm:px-[64px] py-12 md:py-24">

        {/* Breadcrumb */}
        <nav className="mb-8 flex text-sm text-[var(--color-on-muted)] items-center">
          <Link href="/" className="hover:text-[var(--color-primary)] transition-colors">Home</Link>
          <span className="mx-2">/</span>
          <Link href={`/category/${product.category}`} className="hover:text-[var(--color-primary)] transition-colors">{categoryName}</Link>
          <span className="mx-2">/</span>
          <span className="text-[var(--color-secondary)] font-medium truncate max-w-[200px] sm:max-w-none">{product.name}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Product Image Gallery */}
          <div className="flex flex-col gap-4">
            <div className="aspect-square w-full bg-white rounded-[24px] shadow-[0_10px_30px_rgba(33,31,29,0.05)] border border-black/5 overflow-hidden flex items-center justify-center relative">
              <Image src={product.image} alt={product.name} fill className="object-cover" priority />
            </div>

          </div>

          {/* Product Info & Actions */}
          <div className="flex flex-col">
            <div className="flex flex-wrap gap-2 mb-6">
              {product.specs.map(spec => (
                <span key={spec} className="px-3 py-1 rounded-full bg-[var(--color-primary-light)]/20 text-[var(--color-primary-dark)] text-sm font-bold uppercase tracking-wider">
                  {spec}
                </span>
              ))}
            </div>

            <h1 className="text-4xl md:text-5xl font-bold text-[var(--color-secondary)] tracking-tight mb-4">{product.name}</h1>
            <p className="text-2xl font-medium text-[var(--color-secondary)] mb-6">₹{product.price.toLocaleString('en-IN')}</p>

            <p className="text-[var(--color-on-muted)] text-lg leading-relaxed mb-8">
              {product.description}
            </p>

            {/* Secure Add to Cart Action */}
            {/* Secure Add to Cart Action */}
            <AddToCartButton product={product} />

            <div className="space-y-4 border-t border-black/5 pt-8">
              <div className="flex items-center gap-3 text-[var(--color-on-muted)]">
                <ShieldCheck className="w-5 h-5 text-[var(--color-primary)]" />
                <span>Secure Transaction</span>
              </div>
              <div className="flex items-center gap-3 text-[var(--color-on-muted)]">
                <Truck className="w-5 h-5 text-[var(--color-primary)]" />
                <span>Free Next-Day Delivery</span>
              </div>
              <div className="flex items-center gap-3 text-[var(--color-on-muted)]">
                <RotateCcw className="w-5 h-5 text-[var(--color-primary)]" />
                <span>14-Day Free Returns</span>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}
