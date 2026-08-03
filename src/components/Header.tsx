"use client";

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Search, ShoppingBag, Menu, X, User, Star } from 'lucide-react';

const navigationLinks = [
  { id: 'men', label: 'MEN', href: '/category/men' },
  { id: 'women', label: 'WOMEN', href: '/category/women' },
  { id: 'youth', label: 'YOUTH', href: '/category/youth' },
  { id: 'teens', label: 'TEENS', href: '/category/teens' },
  { id: 'home', label: 'HOME & CRAFTS', href: '/category/home-crafts' }
];

export default function Header() {
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 10) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const activeMenuData = navigationLinks.find(n => n.id === activeMenu);

  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      {/* 1. PREMIUM HEADER NAVBAR */}
      <div
        className={`w-full transition-all duration-300 relative z-50 flex items-center justify-between border-b border-[#D4AF37]/25 ${
          isScrolled
            ? 'h-16 bg-[#800020]/95 backdrop-blur-md shadow-md'
            : 'h-16 bg-[#800020] text-white shadow-md'
        }`}
        onMouseLeave={() => setActiveMenu(null)}
      >
        <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Mobile Menu Icon */}
          <button
            className="lg:hidden text-white/90 p-2 -ml-2 hover:text-[#D4AF37] transition-colors"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>

          {/* Brand Identity / Logo */}
          <Link href="/" className="flex items-center space-x-3 cursor-pointer group" onClick={() => setActiveMenu(null)}>
            <div className="w-8 h-8 border-2 border-[#D4AF37] rotate-45 transition-transform duration-500 group-hover:rotate-90 flex items-center justify-center">
              <div className="w-2 h-2 bg-[#D4AF37] rounded-full"></div>
            </div>
            <div className="hidden sm:flex flex-col">
              <span className="font-serif text-xl tracking-[0.2em] uppercase font-semibold text-white leading-none">HERITAGE</span>
              <span className="text-[9px] tracking-[0.3em] uppercase text-[#D4AF37] mt-1 font-medium">LUXE ATELIER</span>
            </div>
          </Link>

          {/* Desktop Navigation Items */}
          <nav className="hidden lg:flex items-center space-x-8 text-[13px] font-medium tracking-wide text-white/95 ml-8">
            {navigationLinks.map((navItem) => (
              <div
                key={navItem.id}
                className="h-full flex items-center"
              >
                <Link
                  href={navItem.href}
                  className="hover:text-[#D4AF37] py-6 border-b-2 border-transparent hover:border-[#D4AF37] transition-all duration-200 cursor-pointer uppercase"
                >
                  {navItem.label}
                </Link>
              </div>
            ))}
          </nav>

          {/* Utility Action Icons */}
          <div className="flex items-center space-x-5 text-white/90">
            <button className="hover:text-[#D4AF37] transition-colors p-1" aria-label="Search">
              <Search className="w-4.5 h-4.5" />
            </button>
            <Link href="/account" className="hover:text-[#D4AF37] transition-colors p-1" aria-label="Profile">
              <User className="w-4.5 h-4.5" />
            </Link>
            <Link href="/wishlist" className="hover:text-[#D4AF37] transition-colors p-1" aria-label="Favorites">
              <Star className="w-4.5 h-4.5" />
            </Link>
            <Link href="/cart" className="relative hover:text-[#D4AF37] transition-colors p-1" aria-label="Cart">
              <ShoppingBag className="w-4.5 h-4.5" />
              <span className="absolute -top-1 -right-1 bg-[#D4AF37] text-[#800020] text-[10px] font-bold rounded-full w-4 h-4 flex items-center justify-center shadow-sm">
                0
              </span>
            </Link>
          </div>
        </div>

        {/* MEGA MENU DROP DOWN - Removed as per new design */}
      </div>

      {/* Backdrop for Mega Menu */}
      {activeMenu && (
        <div
          className="fixed inset-0 top-16 bg-black/10 backdrop-blur-xs z-30 transition-opacity duration-300"
          onMouseEnter={() => setActiveMenu(null)}
        />
      )}

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 top-16 bg-[#FDFBF7] z-40 overflow-y-auto px-6 py-4 lg:hidden">
          <div className="flex flex-col gap-6 mt-4">
            {navigationLinks.map((navItem) => (
              <div key={navItem.id} className="border-b border-gray-200 pb-4">
                <Link
                  href={navItem.href}
                  className="text-lg font-serif font-bold text-[#800020] hover:text-[#D4AF37] transition-colors uppercase"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {navItem.label}
                </Link>
              </div>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
