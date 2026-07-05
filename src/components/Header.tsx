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

  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      {/* Main Nav Bar */}
      <div
        className={`h-[44px] w-full transition-all duration-300 relative z-50 flex flex-col justify-center ${isScrolled
          ? 'bg-[rgba(251,251,253,0.8)] backdrop-blur-md border-b border-gray-200/50'
          : 'bg-[#f5f5f7]'
          }`}
        onMouseLeave={() => setActiveMenu(null)}
      >
        <div className="container mx-auto px-4 max-w-[1024px] h-full flex items-center justify-between">

          {/* Mobile Menu Icon */}
          <button
            className="md:hidden text-[#1d1d1f] p-2 -ml-2"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>

          {/* Logo */}
          <Link href="/" className="text-[#1d1d1f] hover:opacity-70 transition-opacity" onClick={() => setActiveMenu(null)}>
            <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
              {/* Using a simple diamond shape to represent heritage/premium since we can't use apple logo */}
              <path d="M12 2L2 12l10 10 10-10L12 2zm0 17.5L4.5 12 12 4.5 19.5 12 12 19.5z" />
            </svg>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center justify-center gap-8 h-full">
            {navigationLinks.map((navItem) => (
              <div
                key={navItem.id}
                className="h-full flex items-center"
                onMouseEnter={() => setActiveMenu(navItem.id)}
              >
                <Link
                  href={navItem.columns[0]?.links[0]?.href || '#'}
                  className="text-xs text-[#1d1d1f]/80 hover:text-[#1d1d1f] transition-colors tracking-wide cursor-pointer h-full flex items-center"
                >
                  {navItem.label}
                </Link>
              </div>
            ))}
          </nav>

          {/* Icons */}
          <div className="flex items-center gap-4 text-[#1d1d1f]/80">
            <button className="hover:text-[#1d1d1f] transition-colors">
              <Search className="w-4 h-4" />
            </button>
            <Link href="/profile" className="hover:text-[#1d1d1f] transition-colors">
              <User className="w-4 h-4" />
            </Link>
            <Link href="/wishlist" className="hover:text-[#1d1d1f] transition-colors">
              <Star className="w-4 h-4" />
            </Link>
            <Link href="/cart" className="hover:text-[#1d1d1f] transition-colors relative">
              <ShoppingBag className="w-4 h-4" />
              <span className="absolute -top-1 -right-2 text-[8px] font-bold">2</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Desktop Mega Menu Dropdown */}
      <div
        className={`absolute top-0 left-0 w-full bg-[var(--surface-base)] backdrop-blur-xl overflow-hidden transition-all duration-500 ease-in-out z-40 ${activeMenu ? 'h-[400px] pt-[44px] opacity-100 visible' : 'h-0 pt-0 opacity-0 invisible'
          }`}
        onMouseEnter={() => setActiveMenu(activeMenu)}
        onMouseLeave={() => setActiveMenu(null)}
      >
        {activeMenu && (
          <div className="container mx-auto px-4 max-w-[1024px] pt-10 pb-16 h-full flex gap-12">
            {navigationLinks.find(n => n.id === activeMenu)?.columns.map((col, idx) => (
              <div key={idx} className="flex flex-col gap-3">
                <h3 className="text-[11px] text-[#86868b] font-medium tracking-wide">{col.title}</h3>
                <ul className="flex flex-col gap-2">
                  {col.links.map((link, lidx) => (
                    <li key={lidx}>
                      <Link
                        href={link.href}
                        className="text-sm md:text-[22px] font-bold text-[#1d1d1f] hover:text-[var(--brand-heritage)] transition-colors leading-tight"
                        onClick={() => setActiveMenu(null)}
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Backdrop for Mega Menu */}
      {activeMenu && (
        <div
          className="fixed inset-0 top-[44px] bg-black/20 backdrop-blur-sm z-30"
          onMouseEnter={() => setActiveMenu(null)}
        />
      )}

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 top-[44px] bg-[var(--surface-base)] z-40 overflow-y-auto px-6 py-4 md:hidden">
          <div className="flex flex-col gap-6 mt-4">
            {navigationLinks.map((navItem) => (
              <div key={navItem.id} className="border-b border-[#d2d2d7] pb-4">
                <Link
                  href={navItem.columns[0]?.links[0]?.href || '#'}
                  className="text-2xl font-bold text-[#1d1d1f]"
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
