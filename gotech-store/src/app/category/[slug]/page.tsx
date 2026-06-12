import Link from "next/link";
import Image from "next/image";
import { getProductsByCategory } from "@/lib/data";
import { notFound } from "next/navigation";

export default async function CategoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = await params;
  const slug = resolvedParams.slug.toLowerCase();
  
  if (!['phone', 'laptop', 'smartwatch'].includes(slug)) {
    notFound();
  }

  const categoryName = slug.charAt(0).toUpperCase() + slug.slice(1);
  const products = getProductsByCategory(slug);

  return (
    <div className="w-full flex-1 bg-[var(--color-background)]">
      <div className="mx-auto max-w-[1280px] px-[24px] sm:px-[64px] py-12 md:py-24">
        <h1 className="text-4xl md:text-5xl font-bold text-[var(--color-secondary)] mb-4 tracking-tight">
          Shop {categoryName}
        </h1>
        <p className="text-lg text-[var(--color-on-muted)] mb-12">
          Explore the latest and greatest {categoryName} devices.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[24px]">
          {products.map((product) => (
            <Link key={product.id} href={`/product/${product.id}`} className="group block bg-[var(--color-surface)] rounded-[16px] p-6 shadow-[0_10px_30px_rgba(33,31,29,0.05)] hover:-translate-y-1 hover:shadow-[0_15px_40px_rgba(33,31,29,0.08)] transition-all duration-300">
              <div className="aspect-[4/3] w-full bg-neutral-100 rounded-[8px] mb-6 overflow-hidden flex items-center justify-center relative">
                 <Image src={product.image} alt={product.name} fill className="object-cover" />
                 <div className="absolute inset-0 border border-black/5 rounded-[8px] pointer-events-none" />
              </div>
              <h3 className="text-xl font-semibold text-[var(--color-secondary)] mb-2">{product.name}</h3>
              <p className="text-[var(--color-on-muted)] mb-4 line-clamp-1">{product.description}</p>
              <p className="font-medium text-[var(--color-secondary)]">From ₹{product.price.toLocaleString('en-IN')}</p>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
