export const metadata = {
  title: "Privacy Policy | GOTECH",
  description: "GOTECH's privacy policy outlines how we collect, use, and protect your personal data.",
};

export default function PrivacyPage() {
  return (
    <div className="w-full flex-1 bg-[var(--color-background)]">
      <div className="mx-auto max-w-[800px] px-[24px] sm:px-[64px] py-16 md:py-24">
        <h1 className="text-4xl md:text-5xl font-bold text-[var(--color-secondary)] tracking-tight mb-4">Privacy Policy</h1>
        <p className="text-sm text-[var(--color-on-muted)] mb-12">Last updated: June 2026</p>

        <div className="bg-white rounded-[24px] p-8 md:p-10 border border-black/5 shadow-[0_10px_30px_rgba(33,31,29,0.05)]">
          <div className="space-y-8 text-[var(--color-on-muted)] leading-relaxed">
            <section>
              <h2 className="text-xl font-bold text-[var(--color-secondary)] mb-3">1. Information We Collect</h2>
              <p>When you use GOTECH, we may collect personal information such as your name, email address, shipping address, phone number, and payment details. We also collect browsing data, device information, and cookies to improve your experience.</p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-[var(--color-secondary)] mb-3">2. How We Use Your Information</h2>
              <p>Your information is used to process and deliver orders, communicate with you about your purchases, provide customer support, improve our services, and send promotional offers (only with your consent). We never sell your personal data to third parties.</p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-[var(--color-secondary)] mb-3">3. Data Security</h2>
              <p>We use industry-standard encryption (TLS/SSL) for all data transmissions. Payment processing is handled by PCI-DSS compliant partners. Your sensitive data is never stored on our servers in plaintext.</p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-[var(--color-secondary)] mb-3">4. Cookies</h2>
              <p>We use essential cookies to keep your session active and analytics cookies to understand how visitors interact with our site. You can manage cookie preferences in your browser settings at any time.</p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-[var(--color-secondary)] mb-3">5. Third-Party Services</h2>
              <p>We use trusted third-party services for payment processing, email delivery, and analytics. Each provider is contractually obligated to protect your data and use it only for the services they provide to us.</p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-[var(--color-secondary)] mb-3">6. Your Rights</h2>
              <p>You have the right to access, correct, or delete your personal data at any time. You may also opt out of marketing communications. To exercise any of these rights, contact us at support@gotech.store.</p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-[var(--color-secondary)] mb-3">7. Changes to This Policy</h2>
              <p>We may update this privacy policy periodically. Any changes will be posted on this page with an updated revision date. We encourage you to review this page regularly.</p>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
