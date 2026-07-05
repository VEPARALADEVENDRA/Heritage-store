import Link from "next/link";
import { ChevronRight, Filter, SlidersHorizontal, ChevronDown } from "lucide-react";
import { mockProducts, categories } from "@/lib/mockData";
import ProductCard from "@/components/ProductCard";
import { notFound } from "next/navigation";

export default async function CategoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  
  const categoryName = categories.find(c => c.id === slug)?.name || slug.replace('-', ' ');

  // Filter products by category ID
  const products = mockProducts.filter(p => p.categoryId === slug);

  if (!products.length && !categories.find(c => c.id === slug)) {
    notFound();
  }

  return (
    <div className="flex flex-col bg-[#FAF9F6] min-h-screen">
      {/* Breadcrumbs & Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="container mx-auto px-4 py-4 text-xs text-gray-500 flex items-center gap-2">
          <Link href="/" className="hover:text-[var(--brand-heritage)]">Home</Link>
          <ChevronRight className="w-3 h-3" />
          <Link href="/products" className="hover:text-[var(--brand-heritage)]">Categories</Link>
          <ChevronRight className="w-3 h-3" />
          <span className="text-[var(--text-main)] font-semibold capitalize">{categoryName}</span>
        </div>
      </div>

      {/* Editorial Header (Myntra Style) */}
      <div className="bg-white py-8 border-b border-gray-100">
        <div className="container mx-auto px-4 text-center max-w-2xl">
          <h1 className="text-3xl font-bold text-[var(--text-main)] mb-3 tracking-tight capitalize">{categoryName}</h1>
          <p className="text-sm text-gray-500">Discover our authentic, handcrafted collection of {categoryName.toLowerCase()} spanning across India's rich cultural tapestry.</p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8 flex flex-col md:flex-row gap-8">
        {/* Left Column: Filtration */}
        <aside className="w-full md:w-64 flex-shrink-0 hidden md:block">
          <div className="sticky top-24 bg-white p-5 rounded-xl border border-gray-200 shadow-sm">
            <h2 className="text-lg font-bold text-[var(--text-main)] mb-4 flex items-center gap-2">
              <Filter className="w-4 h-4" /> Filters
            </h2>
            
            <hr className="border-gray-100 my-4" />
            
            <div className="mb-6">
              <h3 className="font-semibold text-sm mb-3 flex justify-between items-center cursor-pointer">
                Price <ChevronDown className="w-4 h-4" />
              </h3>
              <ul className="space-y-2 text-sm text-gray-600">
                <li className="flex items-center gap-2 cursor-pointer hover:text-[var(--brand-heritage)]"><input type="checkbox" className="rounded border-gray-300 text-[var(--brand-heritage)] focus:ring-[var(--brand-heritage)]" /> Under ₹1000</li>
                <li className="flex items-center gap-2 cursor-pointer hover:text-[var(--brand-heritage)]"><input type="checkbox" className="rounded border-gray-300 text-[var(--brand-heritage)] focus:ring-[var(--brand-heritage)]" /> ₹1000 - ₹5000</li>
                <li className="flex items-center gap-2 cursor-pointer hover:text-[var(--brand-heritage)]"><input type="checkbox" className="rounded border-gray-300 text-[var(--brand-heritage)] focus:ring-[var(--brand-heritage)]" /> Over ₹5000</li>
              </ul>
            </div>
            
            <div className="mb-2">
              <h3 className="font-semibold text-sm mb-3 flex justify-between items-center cursor-pointer">
                Authenticity <ChevronDown className="w-4 h-4" />
              </h3>
              <ul className="space-y-2 text-sm text-gray-600">
                <li className="flex items-center gap-2 cursor-pointer hover:text-[var(--brand-heritage)]">
                  <input type="checkbox" defaultChecked className="rounded border-gray-300 text-[var(--brand-heritage)] focus:ring-[var(--brand-heritage)]" /> 
                  100% Handloom
                </li>
              </ul>
            </div>
          </div>
        </aside>

        {/* Right Column: Products Grid */}
        <div className="flex-1">
          <div className="flex justify-between items-center mb-6">
            <span className="text-sm text-gray-500 font-medium">Showing {products.length} items</span>
            
            <div className="flex gap-2">
              {/* Mobile Filter Button */}
              <button className="md:hidden flex items-center gap-2 border border-gray-300 bg-white px-3 py-1.5 rounded-lg text-sm font-medium text-gray-700 shadow-sm">
                <SlidersHorizontal className="w-4 h-4" /> Filter
              </button>
              
              <select className="border border-gray-300 bg-white px-3 py-1.5 rounded-lg text-sm font-medium text-gray-700 shadow-sm focus:outline-none focus:border-[var(--brand-heritage)] focus:ring-1 focus:ring-[var(--brand-heritage)] cursor-pointer">
                <option>Sort: Relevance</option>
                <option>Price: Low to High</option>
                <option>Price: High to Low</option>
                <option>New Arrivals</option>
              </select>
            </div>
          </div>

          {/* Anti-Fatigue Grid */}
          <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-2 md:gap-6 bg-[#FAF9F6] md:bg-transparent">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
