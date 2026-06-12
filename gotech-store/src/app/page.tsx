import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { getFeaturedProducts } from "@/lib/data";

export default function Home() {
  const featuredProducts = getFeaturedProducts();

  return (
    <div className="w-full flex-1">
      {/* Hero Section */}
      <section className="relative w-full h-[600px] flex items-center justify-center overflow-hidden bg-[var(--color-surface-dim)]">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent z-10" />
          <Image src="/hero_bg.png" alt="Sleek dark tech environment" fill className="object-cover" priority />
        </div>
        <div className="relative z-10 mx-auto max-w-[1280px] px-[24px] sm:px-[64px] text-center text-white w-full">
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6 text-balance">
            Pro Performance. Absolute Precision.
          </h1>
          <p className="text-lg md:text-xl text-neutral-200 mb-8 max-w-2xl mx-auto">
            Experience the new standard of professional computing. Built for those who demand the very best.
          </p>
          <div className="flex gap-4 justify-center">
            <Link href={`/product/${featuredProducts[0]?.id || 'phone-1'}`}>
              <Button size="lg" className="px-12 rounded-full">Buy Now</Button>
            </Link>
            <Link href="/category/laptop">
              <Button variant="secondary" size="lg" className="px-12 text-white border-white hover:bg-white/10 rounded-full">Learn More</Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Product Highlights */}
      <section className="mx-auto max-w-[1280px] px-[24px] sm:px-[64px] py-24">
        <h2 className="text-3xl font-semibold text-[var(--color-secondary)] mb-12 text-center">Featured Products</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[24px]">
          {featuredProducts.map((product) => (
            <Link key={product.id} href={`/product/${product.id}`} className="group block bg-[var(--color-surface)] rounded-[16px] p-6 shadow-[0_10px_30px_rgba(33,31,29,0.05)] hover:-translate-y-1 hover:shadow-[0_15px_40px_rgba(33,31,29,0.08)] transition-all duration-300">
              <div className="aspect-[4/3] w-full bg-neutral-100 rounded-[8px] mb-6 overflow-hidden relative">
                <Image src={product.image} alt={product.name} fill className="object-cover" />
                <div className="absolute inset-0 border border-black/5 rounded-[8px] pointer-events-none" />
              </div>
              <div className="flex gap-2 mb-3">
                {product.specs.slice(0, 2).map((spec) => (
                  <span key={spec} className="px-2 py-1 rounded-full bg-[var(--color-primary-light)]/20 text-[var(--color-primary-dark)] text-xs font-bold uppercase tracking-wider">{spec}</span>
                ))}
              </div>
              <h3 className="text-xl font-semibold text-[var(--color-secondary)] mb-2">{product.name}</h3>
              <p className="text-[var(--color-on-muted)] mb-4 line-clamp-1">{product.description}</p>
              <p className="font-medium text-[var(--color-secondary)]">From ₹{product.price.toLocaleString('en-IN')}</p>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
