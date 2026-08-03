'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { MapPin, User, UserCheck, Shield, Search, ShoppingBag } from 'lucide-react';

export default function CollectionShowcasePage() {
  const [activeCategory, setActiveCategory] = useState<'men' | 'women' | 'teens' | 'youth'>('men');
  const [currentCatalogImage, setCurrentCatalogImage] = useState(0);

  const collectionData = {
    men: {
      items: [
        { img: 'https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&q=80&w=400', label: "Classic Gold Watch" },
        { img: 'https://images.unsplash.com/photo-1542496658-e33a6d0d50f6?auto=format&fit=crop&q=80&w=400', label: "Vintage Leather Watch" },
        { img: 'https://images.unsplash.com/photo-1614164185128-e4ec99c436d7?auto=format&fit=crop&q=80&w=400', label: "Minimalist Silver Watch" },
      ],
      slider: [
        'https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&q=80&w=400',
        'https://images.unsplash.com/photo-1523170335258-f5ed11844a49?auto=format&fit=crop&q=80&w=400',
        'https://images.unsplash.com/photo-1614164185128-e4ec99c436d7?auto=format&fit=crop&q=80&w=400',
        'https://images.unsplash.com/photo-1542496658-e33a6d0d50f6?auto=format&fit=crop&q=80&w=400',
      ]
    },
    women: {
      items: [
        { img: 'https://images.unsplash.com/photo-1587836173628-ddcc6e885d58?auto=format&fit=crop&q=80&w=400', label: "Rose Gold Elegance" },
        { img: 'https://images.unsplash.com/photo-1604242692760-2f7b0c26856d?auto=format&fit=crop&q=80&w=400', label: "Diamond Bezel Watch" },
        { img: 'https://images.unsplash.com/photo-1509048191080-d2984bad6ae5?auto=format&fit=crop&q=80&w=400', label: "Slim Profile Watch" },
      ],
      slider: [
        'https://images.unsplash.com/photo-1587836173628-ddcc6e885d58?auto=format&fit=crop&q=80&w=400',
        'https://images.unsplash.com/photo-1604242692760-2f7b0c26856d?auto=format&fit=crop&q=80&w=400',
        'https://images.unsplash.com/photo-1509048191080-d2984bad6ae5?auto=format&fit=crop&q=80&w=400',
      ]
    },
    teens: {
      items: [
        { img: 'https://images.unsplash.com/photo-1508656911578-8314545fb22b?auto=format&fit=crop&q=80&w=400', label: "Sport Digital Watch" },
        { img: 'https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?auto=format&fit=crop&q=80&w=400', label: "Everyday Casual" },
        { img: 'https://images.unsplash.com/photo-1548171915-e79a380a2a4b?auto=format&fit=crop&q=80&w=400', label: "White Ceramic Watch" },
      ],
      slider: [
        'https://images.unsplash.com/photo-1508656911578-8314545fb22b?auto=format&fit=crop&q=80&w=400',
        'https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?auto=format&fit=crop&q=80&w=400',
        'https://images.unsplash.com/photo-1548171915-e79a380a2a4b?auto=format&fit=crop&q=80&w=400',
      ]
    },
    youth: {
      items: [
        { img: 'https://images.unsplash.com/photo-1509048191080-d2984bad6ae5?auto=format&fit=crop&q=80&w=400', label: "Colorful Analog" },
        { img: 'https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&q=80&w=400', label: "Durable Strap Watch" },
        { img: 'https://images.unsplash.com/photo-1542496658-e33a6d0d50f6?auto=format&fit=crop&q=80&w=400', label: "First Timepiece" },
      ],
      slider: [
        'https://images.unsplash.com/photo-1509048191080-d2984bad6ae5?auto=format&fit=crop&q=80&w=400',
        'https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&q=80&w=400',
        'https://images.unsplash.com/photo-1542496658-e33a6d0d50f6?auto=format&fit=crop&q=80&w=400',
      ]
    }
  };

  const currentData = collectionData[activeCategory];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentCatalogImage((prev) => (prev + 1) % currentData.slider.length);
    }, 3500);
    return () => clearInterval(timer);
  }, [activeCategory, currentData.slider.length]);

  return (
    <div className="min-h-screen bg-[#4a0414] text-white font-sans relative">

      {/* Top Navigation Bar */}
      <nav className="fixed top-0 w-full p-6 flex justify-between items-center z-50 bg-gradient-to-b from-black/50 to-transparent">
        <Link href="/" className="flex items-center gap-2 text-white hover:opacity-80 transition-opacity">
          <div className="w-8 h-8 border border-white/40 rotate-45 flex items-center justify-center shrink-0">
            <div className="w-3 h-3 bg-white/80 rotate-45" />
          </div>
          <span className="font-serif tracking-[0.2em] text-sm font-semibold ml-2">HERITAGE<br /><span className="text-[8px] tracking-[0.4em] font-sans opacity-70">LUXE ATELIER</span></span>
        </Link>
        <div className="flex items-center gap-6">
          <Search className="w-5 h-5 text-white/80 hover:text-white cursor-pointer" />
          <User className="w-5 h-5 text-white/80 hover:text-white cursor-pointer" />
          <ShoppingBag className="w-5 h-5 text-white/80 hover:text-white cursor-pointer" />
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
        {/* Background Video */}
        <div className="absolute inset-0 z-0">
          <video
            autoPlay
            loop
            muted
            playsInline
            className="absolute inset-0 w-full h-full object-cover"
          >
            <source src="/images/starting_i_need_some_unique_an.mp4" type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-black/30"></div>
        </div>

        {/* Hero Text Overlay */}
        <div className="relative z-10 text-center flex flex-col items-center">
          <h2 className="text-sm tracking-[0.4em] font-semibold uppercase mb-4 text-white/90">Perpetual</h2>
          <h1 className="text-7xl md:text-9xl font-serif tracking-widest text-white drop-shadow-xl">1908</h1>
        </div>
      </section>

      {/* Collection Showcase Section */}
      <section className="relative min-h-screen flex items-center py-24 px-4 w-full overflow-hidden bg-gradient-to-b from-[#200008] to-[#4a0414]">

        <div className="relative z-10 flex w-full max-w-7xl mx-auto h-[800px] items-center transition-opacity duration-500" key={activeCategory}>

          {/* Left Sidebar Menu */}
          <div className="w-24 flex flex-col justify-center gap-10 border-r border-white/10 pr-6 mr-10 relative">

            <div onClick={() => setActiveCategory('men')} className="flex flex-col items-center gap-2 cursor-pointer group relative">
              <div className={`w-10 h-10 rounded-full border ${activeCategory === 'men' ? 'border-[#D4AF37]' : 'border-white/20'} flex items-center justify-center group-hover:bg-white/10 transition-colors relative z-10`}>
                <MapPin className={`w-4 h-4 ${activeCategory === 'men' ? 'text-[#D4AF37]' : 'text-white/90'}`} />
              </div>
              <span className={`text-[10px] uppercase tracking-wider font-medium ${activeCategory === 'men' ? 'text-[#D4AF37]' : 'text-white/80 group-hover:text-white'}`}>Men</span>
              {activeCategory === 'men' && <div className="absolute -right-[25px] top-1/2 -translate-y-1/2 w-[2px] h-16 bg-[#D4AF37] z-20"></div>}
            </div>

            <div onClick={() => setActiveCategory('women')} className="flex flex-col items-center gap-2 cursor-pointer group relative">
              <div className={`w-10 h-10 rounded-full border ${activeCategory === 'women' ? 'border-[#D4AF37]' : 'border-white/20'} flex items-center justify-center group-hover:bg-white/10 transition-colors relative z-10`}>
                <User className={`w-4 h-4 ${activeCategory === 'women' ? 'text-[#D4AF37]' : 'text-white/90'}`} />
              </div>
              <span className={`text-[10px] uppercase tracking-wider font-medium ${activeCategory === 'women' ? 'text-[#D4AF37]' : 'text-white/80 group-hover:text-white'}`}>Woman</span>
              {activeCategory === 'women' && <div className="absolute -right-[25px] top-1/2 -translate-y-1/2 w-[2px] h-16 bg-[#D4AF37] z-20"></div>}
            </div>

            <div onClick={() => setActiveCategory('teens')} className="flex flex-col items-center gap-2 cursor-pointer group relative">
              <div className={`w-10 h-10 rounded-full border ${activeCategory === 'teens' ? 'border-[#D4AF37]' : 'border-white/20'} flex items-center justify-center group-hover:bg-white/10 transition-colors relative z-10`}>
                <UserCheck className={`w-4 h-4 ${activeCategory === 'teens' ? 'text-[#D4AF37]' : 'text-white/90'}`} />
              </div>
              <span className={`text-[10px] uppercase tracking-wider font-medium ${activeCategory === 'teens' ? 'text-[#D4AF37]' : 'text-white/80 group-hover:text-white'}`}>Teens</span>
              {activeCategory === 'teens' && <div className="absolute -right-[25px] top-1/2 -translate-y-1/2 w-[2px] h-16 bg-[#D4AF37] z-20"></div>}
            </div>

            <div onClick={() => setActiveCategory('youth')} className="flex flex-col items-center gap-2 cursor-pointer group relative">
              <div className={`w-10 h-10 rounded-full border ${activeCategory === 'youth' ? 'border-[#D4AF37]' : 'border-white/20'} flex items-center justify-center group-hover:bg-white/10 transition-colors relative z-10`}>
                <Shield className={`w-4 h-4 ${activeCategory === 'youth' ? 'text-[#D4AF37]' : 'text-white/90'}`} />
              </div>
              <span className={`text-[10px] uppercase tracking-wider font-medium ${activeCategory === 'youth' ? 'text-[#D4AF37]' : 'text-white/80 group-hover:text-white'}`}>Youth</span>
              {activeCategory === 'youth' && <div className="absolute -right-[25px] top-1/2 -translate-y-1/2 w-[2px] h-16 bg-[#D4AF37] z-20"></div>}
            </div>

          </div>

          {/* Center Staggered Images */}
          <div className="flex-1 relative flex flex-col items-center justify-center mt-[-40px]">

            {/* Top Watch */}
            <Link href="/watch/1" className="relative -ml-32 mb-[-40px] z-30 group cursor-pointer hover:scale-[1.02] transition-transform duration-500 block">
              <div className="w-[280px] h-[280px] bg-black shadow-2xl relative overflow-hidden">
                <Image
                  src={currentData.items[0].img}
                  alt={currentData.items[0].label}
                  fill
                  className="object-cover hover:scale-110 transition-transform duration-700"
                />
              </div>
              {/* Label */}
              <div className="absolute top-full mt-4 left-1/2 -translate-x-1/2 bg-[#FDF9F2] text-[#2A2A2A] px-6 py-3 shadow-xl z-40 flex items-center gap-3 font-serif whitespace-nowrap">
                <div className="w-1.5 h-1.5 bg-[#800020] rotate-45"></div>
                {currentData.items[0].label}
              </div>
            </Link>

            {/* Middle Watch */}
            <Link href="/watch/1" className="relative ml-20 z-20 group cursor-pointer hover:scale-[1.02] transition-transform duration-500 block">
              <div className="w-[300px] h-[300px] bg-black shadow-2xl relative overflow-hidden">
                <Image
                  src={currentData.items[1].img}
                  alt={currentData.items[1].label}
                  fill
                  className="object-cover hover:scale-110 transition-transform duration-700"
                />
              </div>
              {/* Label */}
              <div className="absolute top-full mt-4 left-1/2 -translate-x-1/2 bg-[#FDF9F2] text-[#2A2A2A] px-6 py-3 shadow-xl z-40 flex items-center gap-3 font-serif whitespace-nowrap">
                <div className="w-1.5 h-1.5 bg-[#800020] rotate-45"></div>
                {currentData.items[1].label}
              </div>
            </Link>

            {/* Bottom Watch */}
            <Link href="/watch/1" className="relative -ml-40 mt-[-60px] z-10 group cursor-pointer hover:scale-[1.02] transition-transform duration-500 block">
              <div className="w-[260px] h-[320px] bg-black shadow-2xl relative overflow-hidden">
                <Image
                  src={currentData.items[2].img}
                  alt={currentData.items[2].label}
                  fill
                  className="object-cover hover:scale-110 transition-transform duration-700"
                />
              </div>
              {/* Label */}
              <div className="absolute top-full mt-4 left-1/2 -translate-x-1/2 bg-[#FDF9F2] text-[#2A2A2A] px-6 py-3 shadow-xl z-40 flex items-center gap-3 font-serif whitespace-nowrap">
                <div className="w-1.5 h-1.5 bg-[#800020] rotate-45"></div>
                {currentData.items[2].label}
              </div>
            </Link>

          </div>

          {/* Floating Mobile Mockup (Bottom Right) */}
          <div className="absolute right-12 bottom-12 z-50">
            <div className="w-[220px] h-[440px] bg-[#FDF9F2] rounded-[32px] shadow-[0_20px_50px_rgba(0,0,0,0.5)] border-4 border-[#D4AF37] p-4 relative overflow-hidden flex flex-col items-center group cursor-pointer hover:scale-105 transition-transform duration-500">

              {/* Speaker Grill */}
              <div className="w-12 h-1 bg-gray-300 rounded-full mb-6 mx-auto"></div>

              {/* Red Arch Image Container inside mobile */}
              <div className="relative w-[140px] h-[180px] bg-[#d61d36] mt-4 flex items-center justify-center shadow-inner overflow-hidden border-2 border-[#D4AF37]/50" style={{ clipPath: 'polygon(50% 0%, 100% 25%, 100% 100%, 0 100%, 0 25%)' }}>
                <div className="absolute inset-0 bg-gradient-to-t from-[#800020]/40 via-transparent to-transparent z-20 pointer-events-none"></div>
                {currentData.slider.map((src, idx) => (
                  <div
                    key={idx}
                    className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${currentCatalogImage === idx ? 'opacity-100 z-10' : 'opacity-0 z-0'}`}
                  >
                    <Image
                      src={src}
                      alt={`Watch Catalog ${idx + 1}`}
                      fill
                      className="object-cover p-1 scale-110"
                    />
                  </div>
                ))}
              </div>

              {/* Pattern text */}
              <div className="mt-8 text-center font-serif">
                <h4 className="text-xl text-[#2A2A2A] tracking-wider font-medium">watch catalog</h4>
              </div>

              {/* Decorative bottom trim in mobile mockup */}
              <div className="absolute bottom-4 left-0 w-full flex justify-center px-4 opacity-70">
                <div className="w-full h-2" style={{
                  backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 20 20' width='10' height='10'%3E%3Cpath d='M10 2 L12 8 L18 10 L12 12 L10 18 L8 12 L2 10 L8 8 Z' fill='%23800020'/%3E%3C/svg%3E")`,
                  backgroundRepeat: 'repeat-x',
                  backgroundPosition: 'center'
                }}></div>
              </div>

            </div>
          </div>

        </div>
      </section>
    </div>
  );
}
