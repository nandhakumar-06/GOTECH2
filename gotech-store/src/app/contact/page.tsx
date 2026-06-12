import { Mail, Phone, MapPin, Clock } from "lucide-react";
import { Button } from "@/components/ui/Button";

export const metadata = {
  title: "Contact Us | GOTECH",
  description: "Get in touch with GOTECH support. We're here to help with orders, returns, and product questions.",
};

export default function ContactPage() {
  return (
    <div className="w-full flex-1 bg-[var(--color-background)]">
      <div className="mx-auto max-w-[1280px] px-[24px] sm:px-[64px] py-16 md:py-24">
        <h1 className="text-4xl md:text-5xl font-bold text-[var(--color-secondary)] tracking-tight mb-4">Contact Us</h1>
        <p className="text-lg text-[var(--color-on-muted)] mb-12 max-w-2xl">
          Have a question about an order, a product, or just want to say hello? We&apos;d love to hear from you.
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Contact Form */}
          <div className="bg-white rounded-[24px] p-8 md:p-10 shadow-[0_10px_30px_rgba(33,31,29,0.05)] border border-black/5">
            <h2 className="text-2xl font-bold text-[var(--color-secondary)] mb-6">Send us a message</h2>
            <form className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="contact-name" className="block text-sm font-medium text-[var(--color-secondary)] mb-2">Name</label>
                  <input id="contact-name" type="text" placeholder="Your name" className="w-full px-4 py-3 rounded-xl border border-black/10 bg-[var(--color-background)] text-[var(--color-secondary)] placeholder:text-[var(--color-on-muted)] focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] transition-all" />
                </div>
                <div>
                  <label htmlFor="contact-email" className="block text-sm font-medium text-[var(--color-secondary)] mb-2">Email</label>
                  <input id="contact-email" type="email" placeholder="you@example.com" className="w-full px-4 py-3 rounded-xl border border-black/10 bg-[var(--color-background)] text-[var(--color-secondary)] placeholder:text-[var(--color-on-muted)] focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] transition-all" />
                </div>
              </div>
              <div>
                <label htmlFor="contact-subject" className="block text-sm font-medium text-[var(--color-secondary)] mb-2">Subject</label>
                <input id="contact-subject" type="text" placeholder="How can we help?" className="w-full px-4 py-3 rounded-xl border border-black/10 bg-[var(--color-background)] text-[var(--color-secondary)] placeholder:text-[var(--color-on-muted)] focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] transition-all" />
              </div>
              <div>
                <label htmlFor="contact-message" className="block text-sm font-medium text-[var(--color-secondary)] mb-2">Message</label>
                <textarea id="contact-message" rows={5} placeholder="Tell us more..." className="w-full px-4 py-3 rounded-xl border border-black/10 bg-[var(--color-background)] text-[var(--color-secondary)] placeholder:text-[var(--color-on-muted)] focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] transition-all resize-none" />
              </div>
              <Button type="submit" size="lg" className="w-full rounded-full">Send Message</Button>
            </form>
          </div>

          {/* Contact Info */}
          <div className="flex flex-col gap-8">
            <div className="bg-white rounded-[24px] p-8 shadow-[0_10px_30px_rgba(33,31,29,0.05)] border border-black/5">
              <h2 className="text-2xl font-bold text-[var(--color-secondary)] mb-6">Get in touch</h2>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-[var(--color-primary-light)]/30 flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5 text-[var(--color-primary)]" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-[var(--color-secondary)]">Email</h3>
                    <p className="text-[var(--color-on-muted)]">support@gotech.store</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-[var(--color-primary-light)]/30 flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5 text-[var(--color-primary)]" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-[var(--color-secondary)]">Phone</h3>
                    <p className="text-[var(--color-on-muted)]">+91 800-GOTECH-1</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-[var(--color-primary-light)]/30 flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5 text-[var(--color-primary)]" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-[var(--color-secondary)]">Address</h3>
                    <p className="text-[var(--color-on-muted)]">GOTECH HQ, Bengaluru, India</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-[var(--color-primary-light)]/30 flex items-center justify-center shrink-0">
                    <Clock className="w-5 h-5 text-[var(--color-primary)]" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-[var(--color-secondary)]">Hours</h3>
                    <p className="text-[var(--color-on-muted)]">Mon – Sat: 9:00 AM – 8:00 PM IST</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
