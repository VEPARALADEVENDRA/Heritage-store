"use client";

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';

export default function Footer() {
  const [footerHeight, setFooterHeight] = useState(0);
  const footerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const updateHeight = () => {
      if (footerRef.current) {
        setFooterHeight(footerRef.current.offsetHeight);
      }
    };

    // Initial measurement
    updateHeight();

    // Setup resize listener
    window.addEventListener("resize", updateHeight);

    // Setup a small timeout to measure again after fonts/images might have loaded
    setTimeout(updateHeight, 100);
    setTimeout(updateHeight, 500);

    return () => window.removeEventListener("resize", updateHeight);
  }, []);

  return (
    <>
      {/* Spacer that creates scrollable area equal to the footer height */}
      <div style={{ height: footerHeight }} className="w-full pointer-events-none" />

      {/* The actual footer, fixed to the bottom and placed behind the main content */}
      <footer
        ref={footerRef}
        className="bg-white text-[#2A2A2A] text-sm pt-12 pb-0 w-full font-sans fixed bottom-0 left-0 -z-10 border-t border-gray-200"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 grid grid-cols-2 md:grid-cols-4 gap-10">
          <div>
            <h5 className="font-bold text-[#800020] tracking-wider uppercase text-xs mb-4">About Us</h5>
            <ul className="space-y-2.5 text-gray-500 font-medium">
              <li><Link href="#story" className="hover:text-[#800020] transition-colors">Our Heritage Story</Link></li>
              <li><Link href="#weavers" className="hover:text-[#800020] transition-colors">Meet The Weavers</Link></li>
              <li><Link href="#sustainability" className="hover:text-[#800020] transition-colors">Sustainability Commitments</Link></li>
            </ul>
          </div>
          
          <div>
            <h5 className="font-bold text-[#800020] tracking-wider uppercase text-xs mb-4">Contact &amp; Care</h5>
            <ul className="space-y-2.5 text-gray-500 font-medium">
              <li><Link href="#support" className="hover:text-[#800020] transition-colors">Atelier Support Desk</Link></li>
              <li><Link href="#boutiques" className="hover:text-[#800020] transition-colors">Boutique Store Locator</Link></li>
              <li><Link href="#wholesale" className="hover:text-[#800020] transition-colors">Wholesale &amp; Corporate Gifting</Link></li>
            </ul>
          </div>
          
          <div>
            <h5 className="font-bold text-[#800020] tracking-wider uppercase text-xs mb-4">Editorial &amp; Blogs</h5>
            <ul className="space-y-2.5 text-gray-500 font-medium">
              <li><Link href="#draping" className="hover:text-[#800020] transition-colors">Saree Draping Masterclasses</Link></li>
              <li><Link href="#history" className="hover:text-[#800020] transition-colors">History of Indian Textiles</Link></li>
            </ul>
          </div>
          
          <div className="flex flex-col justify-between">
            <div>
              <h5 className="font-bold text-[#800020] tracking-wider uppercase text-xs mb-4">Follow The Atelier</h5>
              <div className="flex space-x-3">
                {['f', 'i', 'p', 'y'].map((social: string) => (
                  <span 
                    key={social} 
                    className="w-8 h-8 bg-gray-50 text-gray-500 border border-gray-150 rounded-full flex items-center justify-center hover:bg-[#800020] hover:text-white cursor-pointer transition-all text-xs font-serif font-bold uppercase"
                  >
                    {social}
                  </span>
                ))}
              </div>
            </div>
            <p className="text-xs text-gray-400 mt-6 font-medium">&copy; {new Date().getFullYear()} Heritage Atelier Inc. All rights reserved.</p>
          </div>
        </div>
        
        {/* Intricate Pattern Style Traditional Border Strip at base */}
        <div className="h-2.5 bg-gradient-to-r from-[#800020] via-[#D4AF37] to-[#005F60] w-full"></div>
      </footer>
    </>
  );
}
