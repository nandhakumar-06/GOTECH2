export const metadata = {
  title: "Terms of Service | GOTECH",
  description: "GOTECH terms and conditions for using our e-commerce platform.",
};

export default function TermsPage() {
  return (
    <div className="w-full flex-1 bg-[var(--color-background)]">
      <div className="mx-auto max-w-[800px] px-[24px] sm:px-[64px] py-16 md:py-24">
        <h1 className="text-4xl md:text-5xl font-bold text-[var(--color-secondary)] tracking-tight mb-4">Terms of Service</h1>
        <p className="text-sm text-[var(--color-on-muted)] mb-12">Last updated: June 2026</p>

        <div className="bg-white rounded-[24px] p-8 md:p-10 border border-black/5 shadow-[0_10px_30px_rgba(33,31,29,0.05)]">
          <div className="space-y-8 text-[var(--color-on-muted)] leading-relaxed">
            <section>
              <h2 className="text-xl font-bold text-[var(--color-secondary)] mb-3">1. Acceptance of Terms</h2>
              <p>By accessing or using the GOTECH website, you agree to be bound by these Terms of Service. If you do not agree, please do not use our services.</p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-[var(--color-secondary)] mb-3">2. Account Responsibilities</h2>
              <p>You are responsible for maintaining the confidentiality of your account credentials. All activities that occur under your account are your responsibility. Notify us immediately if you suspect unauthorized access.</p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-[var(--color-secondary)] mb-3">3. Product Information</h2>
              <p>We strive to display accurate product descriptions, specifications, and pricing. However, we do not guarantee that all information is error-free. In the event of a pricing error, we reserve the right to cancel the order and issue a full refund.</p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-[var(--color-secondary)] mb-3">4. Orders & Payment</h2>
              <p>All orders are subject to availability and confirmation. We reserve the right to refuse or cancel any order for any reason, including suspected fraud. Prices are listed in Indian Rupees (₹) unless stated otherwise.</p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-[var(--color-secondary)] mb-3">5. Shipping & Delivery</h2>
              <p>Estimated delivery times are provided for guidance only and are not guaranteed. GOTECH is not responsible for delays caused by couriers, customs, or natural events. Risk of loss transfers to you upon delivery.</p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-[var(--color-secondary)] mb-3">6. Intellectual Property</h2>
              <p>All content on this website, including logos, images, text, and design, is the property of GOTECH and protected by applicable copyright and trademark laws. Unauthorized reproduction is strictly prohibited.</p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-[var(--color-secondary)] mb-3">7. Limitation of Liability</h2>
              <p>GOTECH shall not be liable for any indirect, incidental, or consequential damages arising from the use of our platform or products. Our total liability is limited to the amount you paid for the product in question.</p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-[var(--color-secondary)] mb-3">8. Governing Law</h2>
              <p>These terms are governed by the laws of India. Any disputes shall be resolved in the courts of Bengaluru, Karnataka.</p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-[var(--color-secondary)] mb-3">9. Contact</h2>
              <p>For questions about these Terms of Service, please contact us at support@gotech.store.</p>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
