import Link from "next/link";
import Image from "next/image";
import { Lock, ShieldCheck, ChevronRight } from "lucide-react";
import { mockProducts } from "@/lib/mockData";

export default function CartPage() {
  const cartItems = [mockProducts[0], mockProducts[1]];
  const totalMRP = cartItems.reduce((acc, item) => acc + item.originalPrice, 0);
  const discount = cartItems.reduce((acc, item) => acc + (item.originalPrice - item.price), 0);
  const totalAmount = totalMRP - discount;

  return (
    <div className="flex flex-col bg-[#FAF9F6] min-h-screen">
      {/* Breadcrumbs */}
      <div className="bg-white border-b border-gray-200">
        <div className="container mx-auto px-4 py-4 text-xs text-gray-500 flex items-center gap-2">
          <Link href="/" className="hover:text-[var(--brand-heritage)]">Home</Link>
          <ChevronRight className="w-3 h-3" />
          <span className="text-[var(--text-main)] font-semibold">Shopping Bag</span>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8 max-w-5xl flex flex-col md:flex-row gap-8">
        
        {/* Left Column: Cart Items */}
        <div className="md:w-3/5 flex flex-col gap-4">
          <div className="flex justify-between items-end mb-2">
            <h1 className="text-xl font-bold text-[var(--text-main)]">Shopping Bag <span className="font-normal text-gray-500 text-sm ml-2">({cartItems.length} items)</span></h1>
          </div>

          {/* Delivery Pin Code (Amazon style psychological safety anchor) */}
          <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="text-sm text-gray-600">Deliver to: <span className="font-semibold text-gray-800">400001, Mumbai</span></span>
            </div>
            <button className="text-[var(--brand-heritage)] text-sm font-bold border border-[var(--brand-heritage)] px-3 py-1 rounded">Change</button>
          </div>

          {/* Items */}
          {cartItems.map((item) => (
            <div key={item.id} className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm flex gap-4">
              <div className="relative w-24 h-32 bg-gray-100 rounded-lg overflow-hidden flex-shrink-0 border border-gray-100">
                <Image src={item.image} alt={item.title} fill className="object-cover" sizes="96px" />
              </div>
              <div className="flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="font-medium text-[var(--text-main)]">{item.title}</h3>
                  <p className="text-xs text-gray-500 mt-1">Size: M</p>
                  
                  <div className="flex items-center gap-2 mt-2">
                    <span className="font-bold text-[var(--brand-heritage)]">₹{item.price.toLocaleString('en-IN')}</span>
                    <span className="text-xs text-gray-400 line-through">₹{item.originalPrice.toLocaleString('en-IN')}</span>
                    <span className="text-xs font-bold text-green-600">{Math.round(((item.originalPrice - item.price) / item.originalPrice) * 100)}% OFF</span>
                  </div>
                </div>

                <div className="flex items-center gap-4 mt-4">
                  <select className="border border-gray-300 rounded px-2 py-1 text-sm bg-gray-50 focus:outline-none focus:border-[var(--brand-heritage)] font-medium">
                    <option>Qty: 1</option>
                    <option>Qty: 2</option>
                    <option>Qty: 3</option>
                  </select>
                  <button className="text-sm font-bold text-gray-600 hover:text-[var(--status-urgency)] transition-colors border-l pl-4 border-gray-300">
                    Remove
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Right Column: Order Summary (Frictionless flow primer) */}
        <div className="md:w-2/5">
          <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm sticky top-24">
            <h2 className="text-lg font-bold mb-4 text-[var(--text-main)] border-b pb-2 uppercase tracking-wide text-sm">Price Details ({cartItems.length} Items)</h2>
            
            <div className="space-y-4 text-sm">
              <div className="flex justify-between text-gray-600">
                <span>Total MRP</span>
                <span>₹{totalMRP.toLocaleString('en-IN')}</span>
              </div>
              <div className="flex justify-between text-green-600 font-medium">
                <span>Discount on MRP</span>
                <span>- ₹{discount.toLocaleString('en-IN')}</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>Platform Fee</span>
                <span>₹20</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>Shipping Fee</span>
                <span className="text-green-600 font-medium">FREE</span>
              </div>
            </div>

            <hr className="border-dashed border-gray-300 my-4" />

            <div className="flex justify-between font-bold text-lg text-[var(--text-main)] mb-6">
              <span>Total Amount</span>
              <span>₹{(totalAmount + 20).toLocaleString('en-IN')}</span>
            </div>

            <Link href={`/checkout/${cartItems[0].id}`} className="w-full bg-[var(--brand-cta)] text-white py-4 rounded-xl font-bold text-lg hover:bg-[#e68a2e] transition-all shadow-md flex items-center justify-center gap-2 text-center block">
              Place Order
            </Link>

            <div className="mt-6 flex items-center justify-center gap-2 text-xs text-gray-500 font-medium bg-[#FAF9F6] p-3 rounded-lg border border-gray-100">
              <ShieldCheck className="w-5 h-5 text-green-600" />
              Authentic products. Safe Payments.
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
