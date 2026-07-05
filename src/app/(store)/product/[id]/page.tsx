import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Star, ShieldCheck, Ruler, ChevronRight, Truck, RotateCcw } from "lucide-react";
import { mockProducts } from "@/lib/mockData";

export default async function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const product = mockProducts.find((p) => p.id === id);

  if (!product) {
    notFound();
  }

  const discount = Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100);

  return (
    <div className="flex flex-col bg-[var(--surface-base)] pb-24 md:pb-0">
      {/* Breadcrumbs */}
      <div className="container mx-auto px-4 py-4 text-xs text-gray-500 flex items-center gap-2">
        <Link href="/" className="hover:text-[var(--brand-heritage)]">Home</Link>
        <ChevronRight className="w-3 h-3" />
        <Link href="/products" className="hover:text-[var(--brand-heritage)]">Products</Link>
        <ChevronRight className="w-3 h-3" />
        <span className="text-[var(--text-main)] truncate">{product.title}</span>
      </div>

      <div className="container mx-auto px-0 md:px-4 py-0 md:py-8 flex flex-col md:flex-row gap-0 md:gap-12 max-w-6xl">
        {/* Left: Product Image (Full bleed on mobile) */}
        <div className="md:w-1/2 md:sticky top-24 h-fit">
          <div className="relative aspect-[3/4] md:aspect-square bg-gray-50 md:rounded-2xl overflow-hidden shadow-sm">
            <Image 
              src={product.image} 
              alt={product.title}
              fill
              className="object-cover"
              priority
              sizes="(max-width: 768px) 100vw, 50vw"
            />
            {product.isAuthentic && (
              <div className="absolute top-4 left-4 bg-white/90 backdrop-blur text-[10px] md:text-xs font-bold px-2 py-1 rounded shadow-sm flex items-center gap-1 text-[var(--brand-heritage)] border border-[var(--brand-heritage)]/20">
                <ShieldCheck className="w-3 h-3 md:w-4 md:h-4" />
                100% Authentic Handloom
              </div>
            )}
          </div>
        </div>

        {/* Right: Product Details */}
        <div className="md:w-1/2 flex flex-col pt-4 md:pt-0 px-4 md:px-0">
          <div className="flex items-center gap-2 mb-2 text-xs md:text-sm text-gray-500">
            <Link href="/" className="hover:text-[var(--brand-heritage)]">Home</Link>
            <ChevronRight className="w-3 h-3 md:w-4 md:h-4" />
            <span>Heritage Wear</span>
          </div>

          <h1 className="text-xl md:text-3xl font-bold text-[var(--text-main)] mb-2 md:mb-4 leading-tight">{product.title}</h1>
          
          <div className="flex items-center gap-4 mb-4 md:mb-6">
            <div className="flex items-center text-yellow-500 bg-yellow-50 px-2 py-1 rounded">
              <span className="text-xs md:text-sm font-bold mr-1">{product.rating}</span>
              <Star className="w-3 h-3 md:w-4 md:h-4 fill-current" />
            </div>
            <span className="text-xs md:text-sm text-[var(--brand-heritage)] hover:underline cursor-pointer font-medium">Read {product.reviews} reviews</span>
          </div>

          <hr className="border-gray-200 mb-4 md:mb-6" />

          {/* Pricing Zone */}
          <div className="mb-6 md:mb-8 bg-gray-50 p-4 md:p-6 rounded-xl border border-gray-100">
            <div className="flex items-end gap-3 md:gap-4 mb-2">
              <span className="text-2xl md:text-4xl font-bold text-[var(--text-main)]">₹{product.price.toLocaleString('en-IN')}</span>
              <span className="text-base md:text-xl text-gray-400 line-through mb-1">₹{product.originalPrice.toLocaleString('en-IN')}</span>
              <span className="text-sm md:text-lg font-bold text-green-600 mb-1">{discount}% OFF</span>
            </div>
            <p className="text-[10px] md:text-xs text-gray-500 mb-4 font-medium uppercase tracking-wider">Inclusive of all taxes</p>
          </div>

          <hr className="border-gray-200" />

          {/* Size Selector */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="font-semibold text-[var(--text-main)]">Select Size</span>
              {/* Contextual Size Guide */}
              <button className="flex items-center gap-1 text-[var(--brand-heritage)] text-sm font-semibold border border-[var(--brand-heritage)]/30 px-3 py-1 rounded hover:bg-[#800020]/5 transition-colors">
                <Ruler className="w-4 h-4" />
                Find My Perfect Fit
              </button>
            </div>
            <div className="flex flex-wrap gap-3">
              {['XS', 'S', 'M', 'L', 'XL', 'XXL'].map((size) => (
                <button 
                  key={size}
                  className={`w-12 h-12 rounded-full flex items-center justify-center border font-medium transition-all ${
                    size === 'M' 
                      ? 'border-[var(--brand-heritage)] text-[var(--brand-heritage)] bg-[#800020]/5' 
                      : 'border-gray-300 text-gray-600 hover:border-gray-400'
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          <hr className="border-gray-200" />

          {/* Trust Anchors */}
          <div className="grid grid-cols-2 gap-4">
            <div className="flex items-start gap-3 bg-[#FAF9F6] p-4 rounded-lg border border-gray-100">
              <ShieldCheck className="w-6 h-6 text-[var(--brand-heritage)] shrink-0" />
              <div>
                <h4 className="font-semibold text-sm">100% Authentic</h4>
                <p className="text-xs text-gray-500">Direct from weavers</p>
              </div>
            </div>
            <div className="flex items-start gap-3 bg-[#FAF9F6] p-4 rounded-lg border border-gray-100">
              <RotateCcw className="w-6 h-6 text-[var(--brand-heritage)] shrink-0" />
              <div>
                <h4 className="font-semibold text-sm">15 Days Return</h4>
                <p className="text-xs text-gray-500">Hassle-free process</p>
              </div>
            </div>
          </div>

          {/* Delivery */}
          <div>
            <h3 className="font-semibold text-[var(--text-main)] mb-3 flex items-center gap-2">
              <Truck className="w-5 h-5" /> Delivery Options
            </h3>
            <div className="relative">
              <input 
                type="text" 
                placeholder="Enter Pincode" 
                className="w-full border border-gray-300 rounded-lg py-3 px-4 pr-24 focus:outline-none focus:border-[var(--brand-heritage)]"
              />
              <button className="absolute right-2 top-2 bottom-2 text-[var(--brand-heritage)] font-bold text-sm px-4">
                Check
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Sticky Conversion Block (Fitts’s Law) - Mobile Only (Desktop can use normal buttons above, but we'll show it fixed for demo) */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-3 md:hidden z-40 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)]">
        <div className="flex gap-3">
          {/* 40% Width: Add to Bag */}
          <button className="w-[40%] flex-shrink-0 py-3 rounded-lg border-2 border-[var(--brand-heritage)] text-[var(--brand-heritage)] font-bold text-sm bg-white hover:bg-[#800020]/5 transition-colors">
            Add to Bag
          </button>
          
          {/* 60% Width: Buy Now (High Contrast Accent) */}
          <Link href={`/checkout/${product.id}`} className="w-[60%] flex items-center justify-center py-3 rounded-lg bg-[var(--brand-cta)] text-white font-bold text-sm hover:bg-[#e68a2e] transition-colors shadow-md">
            Buy Now
          </Link>
        </div>
      </div>
      
      {/* Desktop Buy Buttons (hidden on mobile since sticky bar handles it) */}
      <div className="hidden md:flex gap-4 mt-8">
        <button className="flex-1 py-4 rounded-lg border-2 border-[var(--brand-heritage)] text-[var(--brand-heritage)] font-bold bg-white hover:bg-[#800020]/5 transition-colors text-lg">
          Add to Bag
        </button>
        <Link href={`/checkout/${product.id}`} className="flex-1 flex items-center justify-center py-4 rounded-lg bg-[var(--brand-cta)] text-white font-bold hover:bg-[#e68a2e] transition-colors shadow-md text-lg">
          Buy Now
        </Link>
      </div>
    </div>
  );
}
