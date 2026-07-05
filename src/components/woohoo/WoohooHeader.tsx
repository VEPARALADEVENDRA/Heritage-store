import Link from 'next/link';
import { Search, MapPin, ChevronDown, ShoppingCart } from 'lucide-react';

export default function WoohooHeader() {
  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="container mx-auto px-4 h-[72px] flex items-center justify-between gap-6">
        {/* Logo */}
        <Link href="/woohoo" className="flex flex-col flex-shrink-0">
          <span className="text-[#E91E63] font-black text-2xl tracking-tight leading-none">woohoo</span>
          <span className="text-[9px] text-gray-500 font-bold uppercase tracking-widest leading-tight">by Pine Labs</span>
        </Link>

        {/* Search Bar */}
        <div className="flex-1 max-w-2xl hidden md:flex relative group">
          <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
            <Search className="h-5 w-5 text-gray-400 group-focus-within:text-[#E91E63] transition-colors" />
          </div>
          <input 
            type="text" 
            placeholder="Search for Brands and Categories" 
            className="w-full bg-[#F5F5F5] text-sm text-gray-900 rounded-full pl-12 pr-4 py-3 focus:outline-none focus:ring-1 focus:ring-gray-300 transition-shadow"
          />
        </div>

        {/* Right Navigation */}
        <nav className="flex items-center gap-6 text-sm font-bold text-gray-700">
          <div className="hidden lg:flex items-center gap-1 cursor-pointer hover:text-[#E91E63] transition-colors">
            Explore! <ChevronDown className="w-4 h-4" />
          </div>
          <div className="hidden lg:flex items-center gap-1 cursor-pointer hover:text-[#E91E63] transition-colors">
            Offers
          </div>
          <div className="hidden xl:flex items-center gap-1 cursor-pointer hover:text-[#E91E63] transition-colors">
            About Us
          </div>
          <div className="hidden md:block w-px h-6 bg-gray-300"></div>
          <button className="hidden md:block text-[#E91E63] border border-[#E91E63] rounded-full px-6 py-2 hover:bg-[#E91E63] hover:text-white transition-colors">
            Sign In
          </button>
          <div className="flex items-center justify-center w-10 h-10 rounded-full bg-[#F5F5F5] cursor-pointer hover:bg-gray-200 transition-colors relative">
            <ShoppingCart className="w-5 h-5 text-gray-700" />
          </div>
        </nav>
      </div>
    </header>
  );
}
