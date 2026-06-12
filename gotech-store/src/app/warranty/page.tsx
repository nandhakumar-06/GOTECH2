import { ShieldCheck, Wrench, BadgeCheck, AlertTriangle } from "lucide-react";

export const metadata = {
  title: "Warranty | GOTECH",
  description: "Learn about GOTECH product warranty coverage and how to file a claim.",
};

export default function WarrantyPage() {
  return (
    <div className="w-full flex-1 bg-[var(--color-background)]">
      <div className="mx-auto max-w-[900px] px-[24px] sm:px-[64px] py-16 md:py-24">
        <h1 className="text-4xl md:text-5xl font-bold text-[var(--color-secondary)] tracking-tight mb-4">Warranty Information</h1>
        <p className="text-lg text-[var(--color-on-muted)] mb-12 max-w-2xl">
          Every GOTECH product comes with comprehensive manufacturer warranty coverage. Your peace of mind is guaranteed.
        </p>

        {/* Warranty Tiers */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          <div className="bg-white rounded-[20px] p-8 border border-black/5 shadow-[0_4px_12px_rgba(33,31,29,0.03)] text-center">
            <div className="w-14 h-14 rounded-full bg-[var(--color-primary-light)]/30 flex items-center justify-center mx-auto mb-4">
              <ShieldCheck className="w-7 h-7 text-[var(--color-primary)]" />
            </div>
            <h3 className="text-xl font-bold text-[var(--color-secondary)] mb-2">Phones</h3>
            <p className="text-3xl font-bold text-[var(--color-primary)] mb-2">1 Year</p>
            <p className="text-sm text-[var(--color-on-muted)]">Standard manufacturer warranty on all smartphones</p>
          </div>
          <div className="bg-white rounded-[20px] p-8 border border-black/5 shadow-[0_4px_12px_rgba(33,31,29,0.03)] text-center">
            <div className="w-14 h-14 rounded-full bg-[var(--color-primary-light)]/30 flex items-center justify-center mx-auto mb-4">
              <Wrench className="w-7 h-7 text-[var(--color-primary)]" />
            </div>
            <h3 className="text-xl font-bold text-[var(--color-secondary)] mb-2">Laptops</h3>
            <p className="text-3xl font-bold text-[var(--color-primary)] mb-2">2 Years</p>
            <p className="text-sm text-[var(--color-on-muted)]">Extended coverage including on-site repair for laptops</p>
          </div>
          <div className="bg-white rounded-[20px] p-8 border border-black/5 shadow-[0_4px_12px_rgba(33,31,29,0.03)] text-center">
            <div className="w-14 h-14 rounded-full bg-[var(--color-primary-light)]/30 flex items-center justify-center mx-auto mb-4">
              <BadgeCheck className="w-7 h-7 text-[var(--color-primary)]" />
            </div>
            <h3 className="text-xl font-bold text-[var(--color-secondary)] mb-2">Smartwatches</h3>
            <p className="text-3xl font-bold text-[var(--color-primary)] mb-2">1 Year</p>
            <p className="text-sm text-[var(--color-on-muted)]">Full warranty on hardware defects and battery issues</p>
          </div>
        </div>

        {/* Details */}
        <div className="bg-white rounded-[24px] p-8 md:p-10 border border-black/5 shadow-[0_10px_30px_rgba(33,31,29,0.05)]">
          <h2 className="text-2xl font-bold text-[var(--color-secondary)] mb-6">What&apos;s Covered</h2>
          <div className="space-y-6 text-[var(--color-on-muted)] leading-relaxed">
            <div>
              <h3 className="font-semibold text-[var(--color-secondary)] mb-2">Manufacturing Defects</h3>
              <p>Hardware malfunctions, display issues, battery degradation beyond normal use, and component failures that occur under normal use conditions.</p>
            </div>
            <div>
              <h3 className="font-semibold text-[var(--color-secondary)] mb-2">How to File a Claim</h3>
              <p>Contact our support team via email at support@gotech.store or call +91 800-GOTECH-1 with your order number and a description of the issue. We&apos;ll guide you through the process.</p>
            </div>
            <div className="flex items-start gap-3 bg-[var(--color-background)] rounded-xl p-4">
              <AlertTriangle className="w-5 h-5 text-[var(--color-error)] shrink-0 mt-0.5" />
              <div>
                <h3 className="font-semibold text-[var(--color-secondary)] mb-1">Not Covered</h3>
                <p className="text-sm">Physical damage from drops or impacts, water damage (unless the device is water-rated), unauthorized modifications, and software issues are not covered under warranty.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
