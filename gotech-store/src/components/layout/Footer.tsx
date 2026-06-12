import Link from 'next/link';

export function Footer() {
  return (
    <footer className="w-full bg-[var(--color-surface)] border-t border-black/5 py-12 mt-auto">
      <div className="mx-auto max-w-[1280px] px-[24px] sm:px-[64px] grid grid-cols-1 md:grid-cols-4 gap-8">
        <div>
          <h3 className="font-bold text-[var(--color-secondary)] mb-4">GOTECH</h3>
          <p className="text-sm text-[var(--color-on-muted)]">Premium technology for the modern professional.</p>
        </div>
        <div>
          <h4 className="font-semibold text-[var(--color-secondary)] mb-4 text-sm">Shop</h4>
          <ul className="space-y-2 text-sm text-[var(--color-on-muted)]">
            <li><Link href="/category/phone" className="hover:text-[var(--color-primary)]">Phones</Link></li>
            <li><Link href="/category/laptop" className="hover:text-[var(--color-primary)]">Laptops</Link></li>
            <li><Link href="/category/smartwatch" className="hover:text-[var(--color-primary)]">Smartwatches</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold text-[var(--color-secondary)] mb-4 text-sm">Support</h4>
          <ul className="space-y-2 text-sm text-[var(--color-on-muted)]">
            <li><Link href="/contact" className="hover:text-[var(--color-primary)]">Contact Us</Link></li>
            <li><Link href="/faq" className="hover:text-[var(--color-primary)]">FAQ</Link></li>
            <li><Link href="/returns" className="hover:text-[var(--color-primary)]">Returns</Link></li>
            <li><Link href="/warranty" className="hover:text-[var(--color-primary)]">Warranty</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold text-[var(--color-secondary)] mb-4 text-sm">Legal</h4>
          <ul className="space-y-2 text-sm text-[var(--color-on-muted)]">
            <li><Link href="/privacy" className="hover:text-[var(--color-primary)]">Privacy Policy</Link></li>
            <li><Link href="/terms" className="hover:text-[var(--color-primary)]">Terms of Service</Link></li>
          </ul>
        </div>
      </div>
      <div className="mx-auto max-w-[1280px] px-[24px] sm:px-[64px] mt-12 pt-8 border-t border-black/5 text-sm text-center text-[var(--color-on-muted)]">
        &copy; {new Date().getFullYear()} GOTECH. All rights reserved. Built Securely.
      </div>
    </footer>
  );
}
