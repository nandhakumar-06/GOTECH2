import { RotateCcw, PackageCheck, Clock, ShieldCheck } from "lucide-react";

export const metadata = {
  title: "Returns & Refunds | GOTECH",
  description: "Learn about GOTECH's hassle-free return and refund policy.",
};

const steps = [
  { icon: Clock, title: "Initiate within 14 days", description: "Contact our support team within 14 days of delivery to start your return." },
  { icon: PackageCheck, title: "Pack & ship", description: "Pack the product in its original packaging. We'll send a prepaid shipping label to your email." },
  { icon: RotateCcw, title: "Inspection", description: "Once received, our team inspects the product within 2 business days." },
  { icon: ShieldCheck, title: "Refund processed", description: "Your refund is processed to the original payment method within 5–7 business days." },
];

export default function ReturnsPage() {
  return (
    <div className="w-full flex-1 bg-[var(--color-background)]">
      <div className="mx-auto max-w-[900px] px-[24px] sm:px-[64px] py-16 md:py-24">
        <h1 className="text-4xl md:text-5xl font-bold text-[var(--color-secondary)] tracking-tight mb-4">Returns & Refunds</h1>
        <p className="text-lg text-[var(--color-on-muted)] mb-12 max-w-2xl">
          We want you to love your purchase. If something isn&apos;t right, our hassle-free return policy has you covered.
        </p>

        {/* Steps */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {steps.map((step, index) => (
            <div key={index} className="bg-white rounded-[20px] p-6 border border-black/5 shadow-[0_4px_12px_rgba(33,31,29,0.03)] text-center">
              <div className="w-12 h-12 rounded-full bg-[var(--color-primary-light)]/30 flex items-center justify-center mx-auto mb-4">
                <step.icon className="w-6 h-6 text-[var(--color-primary)]" />
              </div>
              <div className="text-xs font-bold text-[var(--color-primary)] uppercase tracking-wider mb-2">Step {index + 1}</div>
              <h3 className="font-bold text-[var(--color-secondary)] mb-2">{step.title}</h3>
              <p className="text-sm text-[var(--color-on-muted)]">{step.description}</p>
            </div>
          ))}
        </div>

        {/* Policy Details */}
        <div className="bg-white rounded-[24px] p-8 md:p-10 border border-black/5 shadow-[0_10px_30px_rgba(33,31,29,0.05)]">
          <h2 className="text-2xl font-bold text-[var(--color-secondary)] mb-6">Return Policy Details</h2>
          <div className="space-y-6 text-[var(--color-on-muted)] leading-relaxed">
            <div>
              <h3 className="font-semibold text-[var(--color-secondary)] mb-2">Eligibility</h3>
              <p>Products must be returned in their original, unopened packaging with all accessories included. Items that show signs of use, damage, or tampering are not eligible for return.</p>
            </div>
            <div>
              <h3 className="font-semibold text-[var(--color-secondary)] mb-2">Non-Returnable Items</h3>
              <p>Earphones, screen protectors, and other hygiene-sensitive accessories cannot be returned once opened. Gift cards and downloadable software are also non-refundable.</p>
            </div>
            <div>
              <h3 className="font-semibold text-[var(--color-secondary)] mb-2">Exchange Policy</h3>
              <p>Want a different colour or variant? We offer free exchanges within 14 days. Simply initiate a return and place a new order, or contact our team to swap directly.</p>
            </div>
            <div>
              <h3 className="font-semibold text-[var(--color-secondary)] mb-2">Damaged or Defective Products</h3>
              <p>If your product arrives damaged or is defective, contact us within 48 hours. We&apos;ll arrange an immediate replacement at no extra cost, including free return shipping.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
