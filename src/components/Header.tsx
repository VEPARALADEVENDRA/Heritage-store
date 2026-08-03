"use client";

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Search, ShoppingBag, Menu, X, User, Star } from 'lucide-react';

const navigationLinks = [
  {
    id: 'store',
    label: 'Store',
    columns: [
      {
        title: 'Shop',
        links: [
          { label: 'Shop the Latest', href: '/products' },
          { label: 'Sarees', href: '/category/heritage-sarees' },
          { label: 'Kurtas', href: '/category/festive-kurtas' },
          { label: 'Jewelry', href: '/category/bridal-jewelry' },
          { label: 'Crafts', href: '/category/handloom-crafts' },
        ]
      },
      {
        title: 'Quick Links',
        links: [
          { label: 'Find a Store', href: '/contact' },
          { label: 'Order Status', href: '/track' },
          { label: 'Heritage Trade In', href: '#' },
          { label: 'Ways to Buy', href: '#' },
        ]
      },
      {
        title: 'Shop Special Stores',
        links: [
          { label: 'Festive Offers', href: '/products' },
          { label: 'Bridal Collection', href: '/category/bridal-jewelry' },
        ]
      }
    ]
  },
  {
    id: 'sarees',
    label: 'Sarees',
    columns: [
      {
        title: 'Explore Sarees',
        links: [
          { label: 'Banarasi Silk', href: '/category/heritage-sarees' },
          { label: 'Kanjeevaram', href: '/category/heritage-sarees' },
          { label: 'Chanderi', href: '/category/heritage-sarees' },
          { label: 'Paithani', href: '/category/heritage-sarees' },
        ]
      }
    ]
  },
  {
    id: 'kurtas',
    label: 'Kurtas',
    columns: [
      {
        title: 'Explore Kurtas',
        links: [
          { label: 'Silk Blend', href: '/category/festive-kurtas' },
          { label: 'Chikankari', href: '/category/festive-kurtas' },
          { label: 'Pathani Suits', href: '/category/festive-kurtas' },
          { label: 'Designer Sets', href: '/category/festive-kurtas' },
        ]
      }
    ]
  },
  {
    id: 'jewelry',
    label: 'Jewelry',
    columns: [
      {
        title: 'Explore Jewelry',
        links: [
          { label: 'Kundan Sets', href: '/category/bridal-jewelry' },
          { label: 'Temple Jewelry', href: '/category/bridal-jewelry' },
          { label: 'Polki Necklaces', href: '/category/bridal-jewelry' },
          { label: 'Antique Jhumkas', href: '/category/bridal-jewelry' },
        ]
      }
    ]
  },
  {
    id: 'crafts',
    label: 'Crafts',
    columns: [
      {
        title: 'Explore Crafts',
        links: [
          { label: 'Handloom Wear', href: '/category/handloom-crafts' },
          { label: 'Home Decor', href: '/category/home-decor' },
        ]
      }
    ]
  }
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
            <div className="w-7 h-7 border-2 border-[#D4AF37] rotate-45 transition-transform duration-500 group-hover:rotate-90 flex items-center justify-center">
              <div className="w-2 h-2 bg-[#D4AF37] rounded-full"></div>
            </div>
            {/* Hidden on desktop screen view if logo is just diamond, but keeping text for accessibility/details if needed */}
            <div className="hidden sm:flex flex-col">
              <span className="font-serif text-lg tracking-widest uppercase font-bold text-white leading-none">Heritage</span>
              <span className="text-[8px] tracking-widest uppercase text-[#D4AF37] -mt-0.5 font-medium">Luxe Atelier</span>
            </div>
          </Link>

          {/* Desktop Navigation Items */}
          <nav className="hidden lg:flex items-center space-x-10 text-xs font-semibold tracking-widest uppercase text-white/95">
            {navigationLinks.map((navItem) => (
              <div
                key={navItem.id}
                className="h-full flex items-center"
                onMouseEnter={() => setActiveMenu(navItem.id)}
              >
                <Link
                  href={navItem.columns[0]?.links[0]?.href || '#'}
                  className="hover:text-[#D4AF37] py-6 border-b-2 border-transparent hover:border-[#D4AF37] transition-all duration-200 cursor-pointer"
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
              <span className="absolute -top-1 -right-1.5 bg-[#D4AF37] text-[#800020] text-[9px] font-bold rounded-full w-3.5 h-3.5 flex items-center justify-center shadow-sm">
                2
              </span>
            </Link>
          </div>
        </div>

        {/* MEGA MENU DROP DOWN */}
        {activeMenu && activeMenuData && (
          <div 
            className={`absolute left-1/2 -translate-x-1/2 top-16 w-full bg-white text-[#2A2A2A] shadow-2xl rounded-b-2xl border-x border-b border-gray-100 p-8 z-50 transform transition-all duration-300 ease-out grid ${
              activeMenuData.columns.length === 3 ? 'grid-cols-3 max-w-4xl' : 'grid-cols-1 max-w-xs'
            } gap-8`}
            onMouseEnter={() => setActiveMenu(activeMenu)}
            onMouseLeave={() => setActiveMenu(null)}
          >
            {activeMenuData.columns.map((col, idx) => (
              <div key={idx}>
                <h4 className="text-[11px] font-bold text-gray-400 tracking-widest uppercase mb-4 pb-1 border-b border-gray-100">{col.title}</h4>
                <ul className="space-y-2 font-semibold text-sm text-gray-800">
                  {col.links.map((link, lidx) => {
                    const isLatest = link.label === "Shop the Latest";
                    return (
                      <li key={lidx}>
                        <Link
                          href={link.href}
                          onClick={() => setActiveMenu(null)}
                          className={`block transition-colors px-3 py-1.5 rounded text-xs tracking-wider uppercase font-semibold ${
                            isLatest
                              ? 'bg-[#F3ECE0] text-[#800020] hover:bg-[#ebdcc5] flex items-center justify-between font-bold'
                              : 'hover:text-[#800020] hover:bg-gray-50'
                          }`}
                        >
                          <span>{link.label}</span>
                          {isLatest && (
                            <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                              <path d="M5 12h14M12 5l7 7-7 7" />
                            </svg>
                          )}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>
        )}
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
                  href={navItem.columns[0]?.links[0]?.href || '#'}
                  className="text-lg font-serif font-bold text-[#800020] hover:text-[#D4AF37] transition-colors"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {navItem.label}
                </Link>
                <div className="mt-2 pl-4 grid grid-cols-2 gap-2">
                  {navItem.columns.flatMap(c => c.links).map((link, lidx) => (
                    <Link
                      key={lidx}
                      href={link.href}
                      className="text-xs text-gray-600 hover:text-[#800020] py-1 block"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      {link.label}
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
