export const metadata = {
  title: "FAQ | GOTECH",
  description: "Frequently asked questions about GOTECH orders, shipping, returns, and products.",
};

const faqs = [
  {
    question: "How long does shipping take?",
    answer: "Standard shipping takes 5–7 business days. Express shipping is available at checkout and delivers within 1–2 business days across major Indian cities.",
  },
  {
    question: "What payment methods do you accept?",
    answer: "We accept all major credit and debit cards, UPI, net banking, and popular wallets. All transactions are processed securely with end-to-end encryption.",
  },
  {
    question: "Can I cancel or modify my order?",
    answer: "You can cancel or modify your order within 1 hour of placing it. After that, the order enters processing and changes may not be possible. Contact our support team for assistance.",
  },
  {
    question: "Do you offer international shipping?",
    answer: "Currently, we ship only within India. International shipping will be available soon. Follow us on social media for updates.",
  },
  {
    question: "Are all products brand new?",
    answer: "Yes, every product sold on GOTECH is 100% brand new, sealed, and comes with the manufacturer's official warranty.",
  },
  {
    question: "How do I track my order?",
    answer: "Once your order ships, you'll receive a confirmation email with a tracking number and link. You can also check your order status by contacting our support team.",
  },
  {
    question: "What if I receive a damaged product?",
    answer: "If your product arrives damaged, contact us within 48 hours with photos of the damage. We'll arrange a free replacement or full refund immediately.",
  },
  {
    question: "Do you price match?",
    answer: "Yes! If you find a lower price on an identical product from an authorized Indian retailer within 7 days of purchase, we'll match the price difference.",
  },
];

export default function FaqPage() {
  return (
    <div className="w-full flex-1 bg-[var(--color-background)]">
      <div className="mx-auto max-w-[800px] px-[24px] sm:px-[64px] py-16 md:py-24">
        <h1 className="text-4xl md:text-5xl font-bold text-[var(--color-secondary)] tracking-tight mb-4">Frequently Asked Questions</h1>
        <p className="text-lg text-[var(--color-on-muted)] mb-12">
          Everything you need to know about shopping with GOTECH.
        </p>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <details
              key={index}
              className="group bg-white rounded-[16px] border border-black/5 shadow-[0_4px_12px_rgba(33,31,29,0.03)] overflow-hidden"
            >
              <summary className="flex items-center justify-between cursor-pointer px-6 py-5 text-[var(--color-secondary)] font-semibold text-lg select-none list-none">
                <span>{faq.question}</span>
                <span className="ml-4 text-[var(--color-primary)] text-2xl font-light transition-transform group-open:rotate-45">+</span>
              </summary>
              <div className="px-6 pb-5 text-[var(--color-on-muted)] leading-relaxed border-t border-black/5 pt-4">
                {faq.answer}
              </div>
            </details>
          ))}
        </div>
      </div>
    </div>
  );
}
