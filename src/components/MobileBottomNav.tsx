import Link from 'next/link';
import { Home, LayoutGrid, ShoppingBag, User } from 'lucide-react';

export default function MobileBottomNav() {
  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 flex justify-around items-center h-16 z-50 pb-safe shadow-[0_-2px_10px_rgba(0,0,0,0.05)]">
      <Link href="/" className="flex flex-col items-center justify-center w-full h-full text-gray-500 hover:text-[var(--brand-heritage)] active:text-[var(--brand-heritage)] transition-colors">
        <Home className="w-6 h-6 mb-1" />
        <span className="text-[10px] font-medium">Home</span>
      </Link>
      
      <Link href="/products" className="flex flex-col items-center justify-center w-full h-full text-gray-500 hover:text-[var(--brand-heritage)] active:text-[var(--brand-heritage)] transition-colors">
        <LayoutGrid className="w-6 h-6 mb-1" />
        <span className="text-[10px] font-medium">Categories</span>
      </Link>
      
      <Link href="/cart" className="flex flex-col items-center justify-center w-full h-full text-gray-500 hover:text-[var(--brand-heritage)] active:text-[var(--brand-heritage)] transition-colors relative">
        <ShoppingBag className="w-6 h-6 mb-1" />
        <span className="absolute top-2 right-6 w-4 h-4 bg-[var(--status-urgency)] text-white text-[9px] font-bold flex items-center justify-center rounded-full border border-white">
          2
        </span>
        <span className="text-[10px] font-medium">Cart</span>
      </Link>
      
      <Link href="/account" className="flex flex-col items-center justify-center w-full h-full text-gray-500 hover:text-[var(--brand-heritage)] active:text-[var(--brand-heritage)] transition-colors">
        <User className="w-6 h-6 mb-1" />
        <span className="text-[10px] font-medium">Account</span>
      </Link>
    </nav>
  );
}
