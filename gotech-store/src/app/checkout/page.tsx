'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/Button';
import { CheckCircle2, Lock, ShieldCheck, X } from 'lucide-react';
import { z } from 'zod';
import emailjs from '@emailjs/browser';
import { useCart } from '@/context/CartContext';

// Secure Zod validation schema for checkout form
const checkoutSchema = z.object({
  email: z.string().email("Invalid email address"),
  name: z.string().min(2, "Name must be at least 2 characters"),
  address: z.string().min(5, "Address is too short"),
  city: z.string().min(2, "City is required"),
  zip: z.string().min(5, "Valid ZIP code is required"),
});

type CheckoutForm = z.infer<typeof checkoutSchema>;
type EmailStatus = 'sent' | 'missing-config' | 'failed';

const hasEmailJsValue = (value: string | undefined): value is string => {
  return Boolean(value && value.trim() && !value.trim().startsWith('your_'));
};

export default function CheckoutPage() {
  const [formData, setFormData] = useState<Partial<CheckoutForm>>({});
  const [errors, setErrors] = useState<Partial<Record<keyof CheckoutForm, string>>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showOrderConfirmed, setShowOrderConfirmed] = useState(false);
  const [emailStatus, setEmailStatus] = useState<EmailStatus | null>(null);
  const { cart, cartTotal } = useCart();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrors({});
    setEmailStatus(null);
    setIsSubmitting(true);

    // Client-side validation to prevent unnecessary requests
    const result = checkoutSchema.safeParse(formData);

    if (!result.success) {
      const formattedErrors: Record<string, string> = {};
      result.error.issues.forEach(issue => {
        if (issue.path[0]) {
          formattedErrors[issue.path[0].toString()] = issue.message;
        }
      });
      setErrors(formattedErrors);
      setIsSubmitting(false);
      return;
    }

    const orderId = `ORD-${Date.now().toString().slice(-8)}`;

    // Generate dynamic inline-styled HTML for all order items in the cart
    const orderItemsHtml = cart.map(item => {
      const nameLower = item.name.toLowerCase();
      let emoji = "📦";
      if (nameLower.includes("laptop") || nameLower.includes("macbook") || nameLower.includes("computer") || nameLower.includes("book")) {
        emoji = "💻";
      } else if (nameLower.includes("phone") || nameLower.includes("iphone") || nameLower.includes("pixel") || nameLower.includes("mobile")) {
        emoji = "📱";
      } else if (nameLower.includes("watch") || nameLower.includes("band") || nameLower.includes("fitbit")) {
        emoji = "⌚";
      }

      return `
<table cellpadding="0" cellspacing="0" border="0" width="100%" style="background-color: #ffffff; border: 1px solid #E4DEDB; border-radius: 12px; margin-bottom: 12px; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; border-collapse: separate; width: 100%;">
  <tr>
    <td style="padding: 16px 20px; vertical-align: middle;">
      <table cellpadding="0" cellspacing="0" border="0" width="100%" style="width: 100%;">
        <tr>
          <!-- Icon Column -->
          <td width="48" style="vertical-align: middle; width: 48px;">
            <div style="width: 44px; height: 44px; background-color: #FAF9F6; border: 1px solid #E4DEDB; border-radius: 10px; text-align: center; line-height: 44px; font-size: 20px;">
              ${emoji}
            </div>
          </td>
          <!-- Details Column -->
          <td style="padding-left: 14px; vertical-align: middle; text-align: left;">
            <div style="font-size: 14px; font-weight: 600; color: #211F1D; line-height: 1.3;">${item.name}</div>
            <div style="font-size: 11px; color: #65625F; margin-top: 2px;">SKU: ${item.id}</div>
          </td>
          <!-- Quantity Column -->
          <td width="60" style="vertical-align: middle; text-align: right; padding-right: 12px; width: 60px;">
            <span style="background-color: #8B004A; color: #ffffff; font-size: 11px; font-weight: 700; border-radius: 6px; padding: 4px 10px; white-space: nowrap; display: inline-block;">${item.quantity}x</span>
          </td>
          <!-- Price Column -->
          <td width="90" style="vertical-align: middle; text-align: right; width: 90px;">
            <span style="font-size: 14px; font-weight: 700; color: #211F1D; white-space: nowrap;">₹${(item.price * item.quantity).toLocaleString('en-IN')}</span>
          </td>
        </tr>
      </table>
    </td>
  </tr>
</table>
      `.trim();
    }).join('\n');

    // EmailJS Integration for Order Automation
    try {
      const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
      const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
      const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;

      if (hasEmailJsValue(serviceId) && hasEmailJsValue(templateId) && hasEmailJsValue(publicKey)) {
        await emailjs.send(
          serviceId,
          templateId,
          {
            order_id: orderId,
            customer_name: result.data.name,
            customer_email: result.data.email,
            customer_address: result.data.address,
            customer_city: result.data.city,
            customer_zip: result.data.zip,
            order_items: orderItemsHtml,
            order_subtotal: cartTotal.toLocaleString('en-IN'),
            order_tax: "0",
            order_total: cartTotal.toLocaleString('en-IN'),
          },
          {
            publicKey,
          }
        );
        setEmailStatus('sent');
      } else {
        // Fallback if EmailJS is not configured
        console.warn("EmailJS credentials not found in environment variables.");
        setEmailStatus('missing-config');
      }
    } catch (error: any) {
      console.error("Failed to send order email:", error);
      console.log("Status:", error?.status);
      console.log("Text:", error?.text);
      setEmailStatus('failed');
    } finally {
      setShowOrderConfirmed(true);
      setIsSubmitting(false);
    }
  };

  return (
    <div className="w-full flex-1 bg-[var(--color-background)]">
      {showOrderConfirmed && (
        <div className="fixed inset-0 z-[10000] flex items-center justify-center px-4">
          <div
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            onClick={() => setShowOrderConfirmed(false)}
          />
          <div className="relative w-full max-w-md rounded-[24px] bg-white p-8 text-center shadow-2xl">
            <button
              type="button"
              onClick={() => setShowOrderConfirmed(false)}
              className="absolute right-4 top-4 rounded-full p-2 text-[var(--color-on-muted)] transition-colors hover:bg-black/5 hover:text-[var(--color-secondary)]"
              aria-label="Close order confirmation"
            >
              <X className="h-5 w-5" />
            </button>
            <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-[var(--color-primary-light)]/20 text-[var(--color-primary)]">
              <CheckCircle2 className="h-9 w-9" />
            </div>
            <h2 className="mb-3 text-2xl font-bold text-[var(--color-secondary)]">
              Order Confirmed
            </h2>
            <p className="mb-6 text-base text-[var(--color-on-muted)]">
              Thanks for shopping on GOTECH.
            </p>
            {emailStatus === 'sent' && (
              <p className="mb-6 rounded-[8px] bg-green-50 px-4 py-3 text-sm font-medium text-green-700">
                A confirmation email has been sent to your inbox.
              </p>
            )}
            {emailStatus === 'missing-config' && (
              <p className="mb-6 rounded-[8px] bg-yellow-50 px-4 py-3 text-sm font-medium text-yellow-800">
                Email automation is not configured yet. Add the EmailJS keys to .env.local and restart the dev server.
              </p>
            )}
            {emailStatus === 'failed' && (
              <p className="mb-6 rounded-[8px] bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
                The order was confirmed, but the email could not be sent. Check your EmailJS service, template, and allowed origins.
              </p>
            )}
            <Button
              type="button"
              className="w-full rounded-full"
              onClick={() => setShowOrderConfirmed(false)}
            >
              Continue Shopping
            </Button>
          </div>
        </div>
      )}
      <div className="mx-auto max-w-[1280px] px-[24px] sm:px-[64px] py-12">
        <div className="text-center mb-12">
          <h1 className="text-3xl font-bold text-[var(--color-secondary)] mb-2 flex items-center justify-center gap-3">
            <Lock className="w-6 h-6 text-[var(--color-primary)]" />
            Secure Checkout
          </h1>
          <p className="text-[var(--color-on-muted)]">Your connection is encrypted and your data is protected.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Form Section */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-[24px] p-8 shadow-[0_10px_30px_rgba(33,31,29,0.05)]">
              <h2 className="text-xl font-semibold mb-6">Shipping Information</h2>
              <form onSubmit={handleSubmit} className="space-y-6">

                {/* Email Field */}
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-[var(--color-secondary)] mb-1">Email Address</label>
                  <input
                    type="email"
                    id="email"
                    className={`w-full px-4 py-3 rounded-[8px] border bg-[var(--color-background)]/50 focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] transition-all ${errors.email ? 'border-[var(--color-error)]' : 'border-black/10'}`}
                    placeholder="you@example.com"
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  />
                  {errors.email && <p className="text-[var(--color-error)] text-sm mt-1">{errors.email}</p>}
                </div>

                {/* Name Field */}
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-[var(--color-secondary)] mb-1">Full Name</label>
                  <input
                    type="text"
                    id="name"
                    className={`w-full px-4 py-3 rounded-[8px] border bg-[var(--color-background)]/50 focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] transition-all ${errors.name ? 'border-[var(--color-error)]' : 'border-black/10'}`}
                    placeholder="John Doe"
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  />
                  {errors.name && <p className="text-[var(--color-error)] text-sm mt-1">{errors.name}</p>}
                </div>

                {/* Address Field */}
                <div>
                  <label htmlFor="address" className="block text-sm font-medium text-[var(--color-secondary)] mb-1">Address</label>
                  <input
                    type="text"
                    id="address"
                    className={`w-full px-4 py-3 rounded-[8px] border bg-[var(--color-background)]/50 focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] transition-all ${errors.address ? 'border-[var(--color-error)]' : 'border-black/10'}`}
                    placeholder="123 Apple Park Way"
                    onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                  />
                  {errors.address && <p className="text-[var(--color-error)] text-sm mt-1">{errors.address}</p>}
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="city" className="block text-sm font-medium text-[var(--color-secondary)] mb-1">City</label>
                    <input
                      type="text"
                      id="city"
                      className={`w-full px-4 py-3 rounded-[8px] border bg-[var(--color-background)]/50 focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] transition-all ${errors.city ? 'border-[var(--color-error)]' : 'border-black/10'}`}
                      placeholder="Cupertino"
                      onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                    />
                    {errors.city && <p className="text-[var(--color-error)] text-sm mt-1">{errors.city}</p>}
                  </div>
                  <div>
                    <label htmlFor="zip" className="block text-sm font-medium text-[var(--color-secondary)] mb-1">ZIP Code</label>
                    <input
                      type="text"
                      id="zip"
                      className={`w-full px-4 py-3 rounded-[8px] border bg-[var(--color-background)]/50 focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] transition-all ${errors.zip ? 'border-[var(--color-error)]' : 'border-black/10'}`}
                      placeholder="95014"
                      onChange={(e) => setFormData({ ...formData, zip: e.target.value })}
                    />
                    {errors.zip && <p className="text-[var(--color-error)] text-sm mt-1">{errors.zip}</p>}
                  </div>
                </div>

                <div className="pt-6">
                  <Button type="submit" size="lg" className="w-full rounded-full" disabled={isSubmitting}>
                    {isSubmitting ? "Processing Securely..." : "Complete Order"}
                  </Button>
                </div>
              </form>
            </div>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-[24px] p-8 shadow-[0_10px_30px_rgba(33,31,29,0.05)] sticky top-28">
              <h2 className="text-xl font-semibold mb-6">Order Summary</h2>

              <div className="space-y-4 mb-6">
                {cart.map(item => (
                  <div key={item.id} className="flex justify-between">
                    <span className="text-[var(--color-on-muted)]">{item.quantity}x {item.name}</span>
                    <span className="font-medium">₹{(item.price * item.quantity).toLocaleString('en-IN')}</span>
                  </div>
                ))}
                {cart.length === 0 && (
                  <p className="text-[var(--color-on-muted)] text-sm">Your cart is empty.</p>
                )}
                <div className="flex justify-between text-sm">
                  <span className="text-[var(--color-on-muted)]">Shipping</span>
                  <span className="font-medium text-green-600">Free</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-[var(--color-on-muted)]">Estimated Tax</span>
                  <span className="font-medium">₹0</span>
                </div>
              </div>

              <div className="border-t border-black/5 pt-4 mb-6">
                <div className="flex justify-between text-lg font-bold">
                  <span>Total</span>
                  <span>₹{cartTotal.toLocaleString('en-IN')}</span>
                </div>
              </div>

              <div className="bg-[var(--color-background)] p-4 rounded-[8px] flex items-start gap-3">
                <ShieldCheck className="w-5 h-5 text-[var(--color-primary)] shrink-0 mt-0.5" />
                <p className="text-xs text-[var(--color-on-muted)] leading-relaxed">
                  This transaction is securely processed. We do not store your payment information on our servers.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}