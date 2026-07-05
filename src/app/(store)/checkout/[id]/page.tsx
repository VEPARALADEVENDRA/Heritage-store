import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ShieldCheck, ChevronLeft, Lock } from "lucide-react";
import { mockProducts } from "@/lib/mockData";

export default async function CheckoutPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const product = mockProducts.find((p) => p.id === id);

  if (!product) {
    notFound();
  }

  return (
    // Absolute inset-0 with high z-index covers the global Header/Footer to create the frictionless tunnel
    <div className="absolute inset-0 z-[100] bg-[var(--surface-base)] min-h-screen flex flex-col font-sans overflow-y-auto">
      {/* Minimal Header */}
      <header className="bg-white border-b border-gray-200 px-4 py-4 flex items-center justify-between sticky top-0 z-10 shadow-sm">
        <Link href={`/product/${product.id}`} className="text-gray-500 hover:text-[var(--text-main)] transition-colors flex items-center gap-1 text-sm font-medium">
          <ChevronLeft className="w-4 h-4" /> Back
        </Link>
        <div className="font-bold text-[var(--brand-heritage)] text-xl tracking-tight">
          Heritage Secure Checkout
        </div>
        <div className="w-16 flex justify-end">
          <Lock className="w-5 h-5 text-green-600" />
        </div>
      </header>

      <div className="container mx-auto px-4 py-8 max-w-4xl flex flex-col md:flex-row gap-8 flex-1">
        
        {/* Left Column: Form & Payment */}
        <div className="md:w-3/5 flex flex-col gap-6">
          {/* Delivery Address */}
          <section className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
            <h2 className="text-lg font-bold mb-4 text-[var(--text-main)] flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-[var(--brand-heritage)] text-white flex items-center justify-center text-xs">1</span>
              Delivery Address
            </h2>
            <div className="grid grid-cols-2 gap-4">
              <input type="text" placeholder="First Name" className="col-span-1 border border-gray-300 rounded-lg py-3 px-4 focus:outline-none focus:border-[var(--brand-heritage)] focus:ring-1 focus:ring-[var(--brand-heritage)]" />
              <input type="text" placeholder="Last Name" className="col-span-1 border border-gray-300 rounded-lg py-3 px-4 focus:outline-none focus:border-[var(--brand-heritage)] focus:ring-1 focus:ring-[var(--brand-heritage)]" />
              <input type="text" placeholder="Mobile Number" className="col-span-2 border border-gray-300 rounded-lg py-3 px-4 focus:outline-none focus:border-[var(--brand-heritage)] focus:ring-1 focus:ring-[var(--brand-heritage)]" />
              <input type="text" placeholder="Pincode" className="col-span-1 border border-gray-300 rounded-lg py-3 px-4 focus:outline-none focus:border-[var(--brand-heritage)] focus:ring-1 focus:ring-[var(--brand-heritage)]" />
              <input type="text" placeholder="City" className="col-span-1 border border-gray-300 rounded-lg py-3 px-4 focus:outline-none focus:border-[var(--brand-heritage)] focus:ring-1 focus:ring-[var(--brand-heritage)]" />
              <textarea placeholder="Address (House No, Building, Street, Area)" rows={3} className="col-span-2 border border-gray-300 rounded-lg py-3 px-4 focus:outline-none focus:border-[var(--brand-heritage)] focus:ring-1 focus:ring-[var(--brand-heritage)]"></textarea>
            </div>
            <button className="mt-4 bg-[var(--brand-heritage)] text-white px-6 py-3 rounded-lg font-bold w-full md:w-auto hover:bg-[#600018] transition-colors shadow-md">
              Deliver Here
            </button>
          </section>

          {/* Payment Options (Default Trust Payments) */}
          <section className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm opacity-50 pointer-events-none">
            <h2 className="text-lg font-bold mb-4 text-[var(--text-main)] flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-gray-300 text-white flex items-center justify-center text-xs">2</span>
              Payment Options
            </h2>
            <div className="flex flex-col gap-3">
              <label className="flex items-center gap-3 p-4 border border-gray-200 rounded-lg cursor-pointer bg-green-50/50">
                <input type="radio" name="payment" defaultChecked className="w-4 h-4 text-green-600 focus:ring-green-500" />
                <span className="font-semibold text-gray-800">UPI (Google Pay, PhonePe, Paytm)</span>
                <div className="ml-auto flex gap-1">
                  <span className="bg-white px-2 py-1 text-[10px] font-bold rounded shadow-sm border border-gray-200">GPay</span>
                </div>
              </label>
              <label className="flex items-center gap-3 p-4 border border-gray-200 rounded-lg cursor-pointer">
                <input type="radio" name="payment" className="w-4 h-4 text-[var(--brand-heritage)] focus:ring-[var(--brand-heritage)]" />
                <span className="font-semibold text-gray-800">Credit / Debit Card</span>
              </label>
              <label className="flex items-center gap-3 p-4 border border-gray-200 rounded-lg cursor-pointer">
                <input type="radio" name="payment" className="w-4 h-4 text-[var(--brand-heritage)] focus:ring-[var(--brand-heritage)]" />
                <span className="font-semibold text-gray-800">Cash on Delivery</span>
              </label>
            </div>
          </section>
        </div>

        {/* Right Column: Order Summary */}
        <div className="md:w-2/5">
          <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm sticky top-24">
            <h2 className="text-lg font-bold mb-4 text-[var(--text-main)] border-b pb-2">Order Summary</h2>
            
            <div className="flex gap-4 mb-6">
              <div className="relative w-20 h-24 bg-gray-100 rounded overflow-hidden flex-shrink-0">
                <Image src={product.image} alt={product.title} fill className="object-cover" sizes="80px" />
              </div>
              <div>
                <h3 className="font-medium text-sm text-[var(--text-main)] line-clamp-2">{product.title}</h3>
                <p className="text-xs text-gray-500 mt-1">Qty: 1 | Size: M</p>
                <div className="mt-2 font-bold text-[var(--text-main)]">₹{product.price.toLocaleString('en-IN')}</div>
              </div>
            </div>

            <hr className="border-dashed border-gray-300 my-4" />

            <div className="space-y-3 text-sm">
              <div className="flex justify-between text-gray-600">
                <span>Total MRP</span>
                <span>₹{product.originalPrice.toLocaleString('en-IN')}</span>
              </div>
              <div className="flex justify-between text-green-600 font-medium">
                <span>Discount on MRP</span>
                <span>- ₹{(product.originalPrice - product.price).toLocaleString('en-IN')}</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>Shipping Fee</span>
                <span className="text-green-600 font-medium">FREE</span>
              </div>
            </div>

            <hr className="border-dashed border-gray-300 my-4" />

            <div className="flex justify-between font-bold text-lg text-[var(--text-main)] mb-6">
              <span>Total Amount</span>
              <span>₹{product.price.toLocaleString('en-IN')}</span>
            </div>

            <button className="w-full bg-[var(--brand-cta)] text-white py-4 rounded-xl font-bold text-lg hover:bg-[#e68a2e] transition-all shadow-[0_4px_14px_0_rgba(255,153,51,0.39)] flex items-center justify-center gap-2">
              <Lock className="w-5 h-5" />
              Pay ₹{product.price.toLocaleString('en-IN')}
            </button>

            {/* Trust Anchor */}
            <div className="mt-6 flex items-center justify-center gap-2 text-xs text-gray-500 font-medium bg-gray-50 p-3 rounded-lg border border-gray-100">
              <ShieldCheck className="w-5 h-5 text-green-600" />
              Safe and secure payments. 100% Authentic products.
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
