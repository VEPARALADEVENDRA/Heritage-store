import Link from "next/link";
import { ChevronRight, Filter, SlidersHorizontal, ChevronDown } from "lucide-react";
import { mockProducts } from "@/lib/mockData";
import ProductCard from "@/components/ProductCard";

export default async function ProductsPage({ searchParams }: { searchParams: Promise<{ filter?: string }> }) {
  const resolvedParams = await searchParams;
  const currentFilter = resolvedParams.filter || 'all';

  // Dynamic filtering based on the selected pill
  let displayProducts = [...mockProducts];
  let filterTitle = "The Grand Festive Collection";
  let filterDesc = "Discover our authentic, handcrafted masterpieces spanning across India's rich cultural tapestry. From Banarasi silks to artisanal jewelry.";

  if (currentFilter === 'trending') {
    displayProducts = mockProducts.filter(p => p.rating >= 4.7).sort((a, b) => b.reviews - a.reviews);
    filterTitle = "🔥 Trending Now";
    filterDesc = "Our highest rated and most loved authentic pieces chosen by thousands of customers.";
  } else if (currentFilter === 'new-arrivals') {
    // Show unique/randomized selection for new arrivals
    displayProducts = mockProducts.filter(p => ['s4', 'k5', 'j3', 'f3', 'd2', 'c3', 'p6'].includes(p.id));
    filterTitle = "✨ New Arrivals";
    filterDesc = "Fresh off the loom. Explore the latest additions to our exclusive heritage collection.";
  } else if (currentFilter === 'wedding') {
    // Show premium, high-value items suitable for weddings
    displayProducts = mockProducts.filter(p => p.price > 8000 || p.categoryId === 'bridal-jewelry' || p.categoryId === 'heritage-sarees');
    filterTitle = "👗 Wedding Edit";
    filterDesc = "Curated luxury for the bride, groom, and family. Authentic Banarasi silks, Sherwanis, and Kundan jewelry.";
  } else if (currentFilter === 'gift') {
    // Show affordable, highly rated items suitable for gifting
    displayProducts = mockProducts.filter(p => p.price < 3000 && p.rating > 4.4);
    filterTitle = "🎁 Gift Store";
    filterDesc = "Thoughtful, handcrafted gifts under ₹3000 that carry the essence of Indian tradition.";
  }

  const isGiftStore = currentFilter === 'gift';

  return (
    <div className="flex flex-col bg-[#FAF9F6] min-h-screen">
      {/* Breadcrumbs & Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="container mx-auto px-4 py-4 text-xs text-gray-500 flex items-center gap-2">
          <Link href="/" className="hover:text-[var(--brand-heritage)]">Home</Link>
          <ChevronRight className="w-3 h-3" />
          <Link href="/products" className="hover:text-[var(--brand-heritage)]">Collection</Link>
          {currentFilter !== 'all' && (
            <>
              <ChevronRight className="w-3 h-3" />
              <span className="text-[var(--text-main)] font-semibold capitalize">{currentFilter.replace('-', ' ')}</span>
            </>
          )}
        </div>
      </div>

      {/* Editorial Header (Myntra Style) */}
      <div className="bg-white py-8 border-b border-gray-100 transition-all duration-300">
        <div className="container mx-auto px-4 text-center max-w-2xl">
          <h1 className="text-3xl font-bold text-[var(--text-main)] mb-3 tracking-tight">{filterTitle}</h1>
          <p className="text-sm text-gray-500 mb-6">{filterDesc}</p>

          {/* Quick Filter Pills */}
          <div className="flex flex-wrap justify-center gap-2">
            <Link href="/products?filter=trending" className={`px-4 py-1.5 rounded-full text-xs font-bold cursor-pointer transition-colors ${currentFilter === 'trending' ? 'bg-[#800020]/10 text-[var(--brand-heritage)] ring-1 ring-[var(--brand-heritage)]' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}>🔥 Trending Now</Link>
            <Link href="/products?filter=new-arrivals" className={`px-4 py-1.5 rounded-full text-xs font-bold cursor-pointer transition-colors ${currentFilter === 'new-arrivals' ? 'bg-[#800020]/10 text-[var(--brand-heritage)] ring-1 ring-[var(--brand-heritage)]' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}>✨ New Arrivals</Link>
            <Link href="/products?filter=wedding" className={`px-4 py-1.5 rounded-full text-xs font-bold cursor-pointer transition-colors ${currentFilter === 'wedding' ? 'bg-[#800020]/10 text-[var(--brand-heritage)] ring-1 ring-[var(--brand-heritage)]' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}>👗 Wedding Edit</Link>
            <Link href="/products?filter=gift" className={`px-4 py-1.5 rounded-full text-xs font-bold cursor-pointer transition-colors ${currentFilter === 'gift' ? 'bg-[#800020]/10 text-[var(--brand-heritage)] ring-1 ring-[var(--brand-heritage)]' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}>🎁 Gift Store</Link>
            {currentFilter !== 'all' && (
              <Link href="/products" className="px-4 py-1.5 rounded-full text-xs font-bold cursor-pointer transition-colors bg-gray-800 text-white hover:bg-black">Clear Filters</Link>
            )}
          </div>
        </div>
      </div>

      {isGiftStore ? (
        <div className="bg-[#FAF8F5] w-full flex-1 pb-24 font-sans">
          {/* Woohoo Style Hero */}
          <div className="container mx-auto px-4 pt-16 pb-12 flex flex-col md:flex-row items-center gap-12 md:gap-20">
            <div className="md:w-1/2 flex flex-col items-start">
              <h1 className="text-6xl md:text-[5.5rem] font-black text-[#11382C] leading-[1.05] tracking-tighter mb-6">
                Flat 10%<br />Instant Off
              </h1>
              <p className="text-xl md:text-2xl text-gray-800 mb-10 max-w-lg font-medium leading-relaxed">
                Extra 10% savings on every Heritage Store gift. Pay smarter with authentic handloom vouchers. Delivered instantly.
              </p>
              
              <button className="flex items-center gap-4 group cursor-pointer">
                <div className="bg-[#11382C] text-white p-4 rounded-full group-hover:scale-110 transition-transform duration-300 shadow-lg">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
                </div>
                <span className="font-bold text-[#11382C] text-lg">Grab the offer</span>
              </button>
            </div>
            
            <div className="md:w-1/2 w-full">
              <div className="relative aspect-[4/3] rounded-[2rem] overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1607344645866-009c320b63e0?q=80&w=1200&auto=format&fit=crop" 
                  alt="Luxury Gifts" 
                  className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-1000 ease-in-out"
                />
                <div className="absolute bottom-4 right-4 bg-red-600 text-white font-black px-6 py-3 rounded-lg shadow-2xl">
                  HERITAGE GIFT
                </div>
              </div>
            </div>
          </div>

          {/* Woohoo Style Navigation Pills (With Icons) */}
          <div className="container mx-auto px-4 pt-8 pb-12">
            <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide items-center">
              <span className="flex items-center gap-2 border border-[#11382C] bg-[#11382C] text-white rounded-full px-5 py-2 whitespace-nowrap font-bold text-sm cursor-pointer shadow-md hover:-translate-y-0.5 transition-transform">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/></svg>
                All Brands
              </span>
              <span className="flex items-center gap-2 border border-gray-300 rounded-full px-5 py-2 whitespace-nowrap font-semibold text-sm bg-white hover:border-[#11382C] cursor-pointer text-gray-700 hover:-translate-y-0.5 transition-transform">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="8" cy="21" r="1"/><circle cx="19" cy="21" r="1"/><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"/></svg>
                Ecommerce
              </span>
              <span className="flex items-center gap-2 border border-gray-300 rounded-full px-5 py-2 whitespace-nowrap font-semibold text-sm bg-white hover:border-[#11382C] cursor-pointer text-gray-700 hover:-translate-y-0.5 transition-transform">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.2-1.1.7l-1.2 3.6c-.1.4 0 .9.3 1.2l4.6 3.5-3.4 3.4c-.4.4-.6.9-.5 1.4l.6 2.3c.1.5.6.8 1.1.7l2.3-.6c.5-.1.9-.4 1.4-.5l3.4-3.4 3.5 4.6c.3.3.8.4 1.2.3l3.6-1.2c.5-.2.8-.6.7-1.1Z"/></svg>
                Travel
              </span>
              <span className="flex items-center gap-2 border border-gray-300 rounded-full px-5 py-2 whitespace-nowrap font-semibold text-sm bg-white hover:border-[#11382C] cursor-pointer text-gray-700 hover:-translate-y-0.5 transition-transform">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>
                Daily Needs
              </span>
              <span className="flex items-center gap-2 border border-gray-300 rounded-full px-5 py-2 whitespace-nowrap font-semibold text-sm bg-white hover:border-[#11382C] cursor-pointer text-gray-700 hover:-translate-y-0.5 transition-transform">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M6 3h12l4 6-10 13L2 9Z"/><path d="M11 3 8 9l4 13 4-13-3-6"/><path d="M2 9h20"/></svg>
                Jewellery
              </span>
            </div>
          </div>

          {/* Spotlight Horizontal Carousel (Brands) */}
          <div className="container mx-auto px-4 py-8">
            <h2 className="text-3xl font-black text-[#11382C] mb-8">In The Spotlight</h2>
            <div className="flex gap-6 overflow-x-auto pb-8 scrollbar-hide">
              {[
                { name: "Amazon Pay", color: "bg-blue-500", off: "2%" },
                { name: "Flipkart", color: "bg-yellow-400", off: "1.5%" },
                { name: "Myntra", color: "bg-pink-500", off: "5%" },
                { name: "MakeMyTrip", color: "bg-red-500", off: "8%" },
                { name: "Nykaa", color: "bg-fuchsia-600", off: "4%" },
                { name: "Croma", color: "bg-teal-500", off: "3%" }
              ].map((brand, i) => (
                <div key={i} className="flex-shrink-0 w-48 bg-white rounded-2xl shadow-sm border border-gray-100 p-6 flex flex-col items-center justify-center cursor-pointer hover:shadow-xl hover:-translate-y-1 transition-all group">
                  <div className={`w-16 h-16 rounded-full ${brand.color} text-white flex items-center justify-center font-bold text-xl mb-4 group-hover:scale-110 transition-transform`}>
                    {brand.name[0]}
                  </div>
                  <h3 className="font-bold text-gray-800 text-center mb-1">{brand.name}</h3>
                  <p className="text-green-600 font-black text-sm">Upto {brand.off} Off</p>
                </div>
              ))}
            </div>
          </div>

          {/* Mega Offers Grid */}
          <div className="container mx-auto px-4 py-12">
            <h2 className="text-3xl font-black text-[#11382C] mb-8">Amazing Offers</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="bg-gradient-to-r from-orange-400 to-red-500 rounded-3xl p-8 text-white relative overflow-hidden aspect-[2/1] flex flex-col justify-center cursor-pointer group shadow-lg">
                <div className="relative z-10 max-w-[60%]">
                  <h3 className="text-3xl font-black mb-2">Swiggy Money</h3>
                  <p className="text-lg font-medium opacity-90 mb-6">Flat 4% Instant Off</p>
                  <span className="bg-white text-red-600 px-6 py-2 rounded-full font-bold shadow-md inline-block">Buy Now</span>
                </div>
                <div className="absolute right-[-10%] bottom-[-20%] w-64 h-64 bg-white/20 rounded-full blur-3xl group-hover:scale-150 transition-transform duration-700"></div>
              </div>
              
              <div className="bg-gradient-to-r from-blue-600 to-indigo-700 rounded-3xl p-8 text-white relative overflow-hidden aspect-[2/1] flex flex-col justify-center cursor-pointer group shadow-lg">
                <div className="relative z-10 max-w-[60%]">
                  <h3 className="text-3xl font-black mb-2">BookMyShow</h3>
                  <p className="text-lg font-medium opacity-90 mb-6">Save 10% on Movies</p>
                  <span className="bg-white text-indigo-700 px-6 py-2 rounded-full font-bold shadow-md inline-block">Explore Deals</span>
                </div>
                <div className="absolute right-[-10%] bottom-[-20%] w-64 h-64 bg-white/20 rounded-full blur-3xl group-hover:scale-150 transition-transform duration-700"></div>
              </div>
            </div>
          </div>

          {/* Trending Brands Grid (Classic Woohoo Card Style) */}
          <div className="container mx-auto px-4 py-12">
            <h2 className="text-3xl font-black text-[#11382C] mb-8">Trending Brands</h2>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { title: "KFC E-Gift Card", img: "https://images.unsplash.com/photo-1513694203232-719a280e022f?w=500&h=400&fit=crop", offer: "Save 5%" },
                { title: "Uber Vouchers", img: "https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?w=500&h=400&fit=crop", offer: "Flat 3% Off" },
                { title: "Zomato Pro", img: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=500&h=400&fit=crop", offer: "Save 7%" },
                { title: "Domino's Pizza", img: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=500&h=400&fit=crop", offer: "Extra 10% Off" },
                { title: "PVR Cinemas", img: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=500&h=400&fit=crop", offer: "Flat 15% Off" },
                { title: "Lifestyle Stores", img: "https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?w=500&h=400&fit=crop", offer: "Save 8%" },
                { title: "Bata", img: "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=500&h=400&fit=crop", offer: "Save 4%" },
                { title: "Baskin Robbins", img: "https://images.unsplash.com/photo-1559703248-dcaaec9fab78?w=500&h=400&fit=crop", offer: "Flat 6% Off" },
              ].map((card, i) => (
                <div key={i} className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-300 flex flex-col group cursor-pointer border border-gray-100">
                  <div className="relative aspect-[4/3] w-full overflow-hidden">
                    <img src={card.img} alt={card.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out" />
                    <div className="absolute top-0 left-0 bg-[#E91E63] text-white text-[10px] font-black px-4 py-1.5 rounded-br-lg z-10 uppercase tracking-widest">
                      {card.offer}
                    </div>
                  </div>
                  <div className="p-4 bg-white relative z-20">
                    <h3 className="font-bold text-gray-900 line-clamp-1">{card.title}</h3>
                    <p className="text-sm text-green-600 font-bold mt-1">E-Gift Card</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      ) : (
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
                  Categories <ChevronDown className="w-4 h-4" />
                </h3>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li className="flex items-center gap-2 cursor-pointer hover:text-[var(--brand-heritage)]"><input type="checkbox" className="rounded border-gray-300 text-[var(--brand-heritage)] focus:ring-[var(--brand-heritage)]" /> Sarees</li>
                  <li className="flex items-center gap-2 cursor-pointer hover:text-[var(--brand-heritage)]"><input type="checkbox" className="rounded border-gray-300 text-[var(--brand-heritage)] focus:ring-[var(--brand-heritage)]" /> Kurtas</li>
                  <li className="flex items-center gap-2 cursor-pointer hover:text-[var(--brand-heritage)]"><input type="checkbox" className="rounded border-gray-300 text-[var(--brand-heritage)] focus:ring-[var(--brand-heritage)]" /> Jewelry</li>
                  <li className="flex items-center gap-2 cursor-pointer hover:text-[var(--brand-heritage)]"><input type="checkbox" className="rounded border-gray-300 text-[var(--brand-heritage)] focus:ring-[var(--brand-heritage)]" /> Footwear</li>
                </ul>
              </div>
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
              <span className="text-sm text-gray-500 font-medium">Showing {displayProducts.length} items</span>
              <div className="flex gap-2">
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

            <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-2 md:gap-6 bg-[#FAF9F6] md:bg-transparent">
              {displayProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
