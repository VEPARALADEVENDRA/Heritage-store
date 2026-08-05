'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Mail, ArrowRight, Search, User, Star, ShoppingBag, Send } from 'lucide-react';

// Custom inline SVG icons for social networks (guarantees cross-version compatibility)
const FacebookIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </svg>
);

const InstagramIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
  </svg>
);

const YoutubeIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z" />
    <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" />
  </svg>
);

// Highly detailed mathematical line-art Mandala SVG component for watermarks
const MandalaWatermark = ({ className }: { className?: string }) => (
  <svg
    viewBox="0 0 200 200"
    fill="none"
    stroke="#D4AF37"
    strokeWidth="0.6"
    strokeOpacity="0.12"
    className={className}
  >
    <circle cx="100" cy="100" r="90" />
    <circle cx="100" cy="100" r="75" strokeDasharray="3 3" />
    <circle cx="100" cy="100" r="60" />
    <circle cx="100" cy="100" r="45" strokeDasharray="2 2" />
    <circle cx="100" cy="100" r="30" />
    <circle cx="100" cy="100" r="15" />
    {/* Radiating lines */}
    {Array.from({ length: 32 }).map((_, i) => {
      const angle = (i * 360) / 32;
      return (
        <line
          key={i}
          x1="100"
          y1="100"
          x2={100 + 90 * Math.cos((angle * Math.PI) / 180)}
          y2={100 + 90 * Math.sin((angle * Math.PI) / 180)}
        />
      );
    })}
    {/* Nested decorative scallops */}
    {Array.from({ length: 48 }).map((_, i) => {
      const angle = (i * 360) / 48;
      const x = 100 + 90 * Math.cos((angle * Math.PI) / 180);
      const y = 100 + 90 * Math.sin((angle * Math.PI) / 180);
      return (
        <circle
          key={i}
          cx={x}
          cy={y}
          r="3"
          className="fill-none stroke-[#D4AF37] stroke-[0.3] opacity-60"
        />
      );
    })}
  </svg>
);

// Sector mandala watermark centered at the bottom-left corner of the content area in burgundy
const CornerMandala = ({ className }: { className?: string }) => (
  <svg
    viewBox="0 0 100 100"
    fill="none"
    stroke="#800020"
    strokeWidth="0.8"
    strokeOpacity="0.25"
    className={className}
  >
    {/* Sector circles centered at 0, 100 */}
    <circle cx="0" cy="100" r="10" />
    <circle cx="0" cy="100" r="20" strokeDasharray="1.5 1.5" />
    <circle cx="0" cy="100" r="30" />
    <circle cx="0" cy="100" r="40" />
    <circle cx="0" cy="100" r="50" strokeDasharray="2 1" />
    <circle cx="0" cy="100" r="60" />
    <circle cx="0" cy="100" r="70" />
    <circle cx="0" cy="100" r="80" strokeDasharray="1 2" />
    <circle cx="0" cy="100" r="90" />
    {/* Ornate loop shapes and lines radiating from 0, 100 */}
    {Array.from({ length: 18 }).map((_, i) => {
      const angle = (i * 90) / 18;
      const rad = (angle * Math.PI) / 180;
      const x1 = 65 * Math.cos(rad);
      const y1 = 100 - 65 * Math.sin(rad);
      const x2 = 85 * Math.cos(rad);
      const y2 = 100 - 85 * Math.sin(rad);
      const cx_dot = 88 * Math.cos(rad);
      const cy_dot = 100 - 88 * Math.sin(rad);
      return (
        <g key={i}>
          <line x1={x1} y1={y1} x2={x2} y2={y2} />
          <circle cx={cx_dot} cy={cy_dot} r="1.2" className="fill-[#800020] opacity-35" />
        </g>
      );
    })}
    {/* Fan petals */}
    {Array.from({ length: 9 }).map((_, i) => {
      const angle = (i * 90) / 9 + 5;
      const rad = (angle * Math.PI) / 180;
      const x = 55 * Math.cos(rad);
      const y = 100 - 55 * Math.sin(rad);
      return (
        <path
          key={i}
          d={`M 0,100 Q ${x * 0.75},${100 - y * 0.75} ${x},${y}`}
          className="stroke-[#800020] stroke-[0.4]"
        />
      );
    })}
  </svg>
);

// Traditional Indian Rangoli SVG component for corners
const RangoliWatermark = ({ className }: { className?: string }) => (
  <svg
    viewBox="0 0 200 200"
    fill="none"
    className={className}
  >
    <g transform="translate(100, 100)">
      <circle cx="0" cy="0" r="15" fill="#800020" fillOpacity="0.05" stroke="#D4AF37" strokeWidth="1" strokeOpacity="0.3" />
      <circle cx="0" cy="0" r="25" stroke="#800020" strokeWidth="0.5" strokeOpacity="0.15" strokeDasharray="2 2" />
      <circle cx="0" cy="0" r="40" stroke="#D4AF37" strokeWidth="1" strokeOpacity="0.2" />
      <circle cx="0" cy="0" r="70" stroke="#800020" strokeWidth="0.5" strokeOpacity="0.1" strokeDasharray="4 4" />
      <circle cx="0" cy="0" r="95" stroke="#D4AF37" strokeWidth="0.5" strokeOpacity="0.2" />
      
      {Array.from({ length: 16 }).map((_, i) => {
        const angle = (i * 360) / 16;
        return (
          <g key={`petal-${i}`} transform={`rotate(${angle})`}>
            <path d="M 0 15 Q 10 30 0 40 Q -10 30 0 15" fill="#800020" fillOpacity="0.03" stroke="#800020" strokeWidth="0.5" strokeOpacity="0.15" />
            <path d="M 0 40 Q 20 60 0 95 Q -20 60 0 40" fill="none" stroke="#D4AF37" strokeWidth="0.8" strokeOpacity="0.2" />
            <circle cx="0" cy="80" r="2" fill="#800020" fillOpacity="0.15" />
            <circle cx="0" cy="100" r="3" fill="#D4AF37" fillOpacity="0.2" />
          </g>
        );
      })}
    </g>
  </svg>
);

export default function HeritageLandingPage(): React.JSX.Element {
  const [activeCategory, setActiveCategory] = useState<'all' | 'men' | 'women' | 'teens'>('all');
  const [currentArchImage, setCurrentArchImage] = useState(0);

  const archImages = [
    'https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&q=80&w=600', // Impressive Bridal Lehenga
    'https://images.unsplash.com/photo-1550614000-4b95d4ed7676?auto=format&fit=crop&q=80&w=600', // Premium Men's Ethnic Wear
    'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&q=80&w=600', // Teens / Youth Traditional
    'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&q=80&w=600', // Luxury Gift Collections
    'https://images.unsplash.com/photo-1605518216938-7c31b7b14ad0?auto=format&fit=crop&q=80&w=600', // Rich Fabric Details & Decor
    'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&q=80&w=600', // Stunning Silk Saree
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentArchImage((prev) => (prev + 1) % archImages.length);
    }, 4000); // 4 second interval
    return () => clearInterval(timer);
  }, []);

  const categoryData = {
    all: {
      topItems: [
        { img: 'https://images.unsplash.com/photo-1596568259929-c8c366ff5d5e?auto=format&fit=crop&q=80&w=200', name: "Men's Heritage Sherwani" },
        { img: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&q=80&w=200', name: "Women's Kanjivaram Saree" },
        { img: 'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&q=80&w=200', name: "Teen's Daily Kurtas" }
      ],
      heading: 'Exquisite Heritage',
      bottomItems: [
        { img: 'https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&q=80&w=200', name: "Man's Watch" },
        { img: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&q=80&w=200', name: "Women's Necklace" },
        { img: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&q=80&w=200', name: "Teen's Leather Bag" }
      ]
    },
    men: {
      topItems: [
        { img: 'https://images.unsplash.com/photo-1596568259929-c8c366ff5d5e?auto=format&fit=crop&q=80&w=200', name: "Men's Heritage Sherwani" },
        { img: 'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&q=80&w=200', name: "Classic Silk Kurta" },
        { img: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&q=80&w=200', name: "Embroidered Bandhgala" }
      ],
      heading: 'Men\'s Exclusives',
      bottomItems: [
        { img: 'https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&q=80&w=200', name: "Man's Watch" },
        { img: 'https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&q=80&w=200', name: "Leather Brogues" },
        { img: 'https://images.unsplash.com/photo-1602751584552-8ba73aad10e1?auto=format&fit=crop&q=80&w=200', name: "Premium Cufflinks" }
      ]
    },
    women: {
      topItems: [
        { img: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&q=80&w=200', name: "Women's Kanjivaram Saree" },
        { img: 'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&q=80&w=200', name: "Banarasi Silk Saree" },
        { img: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&q=80&w=200', name: "Bridal Lehenga" }
      ],
      heading: 'Women\'s Exclusives',
      bottomItems: [
        { img: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&q=80&w=200', name: "Women's Necklace" },
        { img: 'https://images.unsplash.com/photo-1602751584552-8ba73aad10e1?auto=format&fit=crop&q=80&w=200', name: "Gold Bangles" },
        { img: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&q=80&w=200', name: "Diamond Earrings" }
      ]
    },
    teens: {
      topItems: [
        { img: 'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&q=80&w=200', name: "Teen's Daily Kurtas" },
        { img: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&q=80&w=200', name: "Festive Wear" },
        { img: 'https://images.unsplash.com/photo-1596568259929-c8c366ff5d5e?auto=format&fit=crop&q=80&w=200', name: "Casual Ethnic" }
      ],
      heading: 'Teen\'s Exclusives',
      bottomItems: [
        { img: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&q=80&w=200', name: "Teen's Leather Bag" },
        { img: 'https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&q=80&w=200', name: "Stylish Watch" },
        { img: 'https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&q=80&w=200', name: "Footwear" }
      ]
    }
  };

  const currentData = categoryData[activeCategory];

  return (
    <div className="min-h-screen bg-[#FDFBF7] text-[#2A2A2A] font-sans selection:bg-[#D4AF37] selection:text-white antialiased relative pt-6 overflow-x-hidden">

      {/* Corner Rangoli Designs */}
      <RangoliWatermark className="absolute top-0 left-0 w-[400px] h-[400px] -translate-x-1/2 -translate-y-1/2 pointer-events-none select-none z-0 opacity-80" />
      <RangoliWatermark className="absolute top-0 right-0 w-[400px] h-[400px] translate-x-1/2 -translate-y-1/2 pointer-events-none select-none z-0 opacity-80" />

      {/* Ornate Side Borders */}
      <div className="absolute top-0 left-0 bottom-0 w-[30px] pointer-events-none select-none z-0" style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 30 60' width='30' height='60'%3E%3Cline x1='2' y1='0' x2='2' y2='60' stroke='%23D4AF37' stroke-width='1' opacity='0.5'/%3E%3Cline x1='28' y1='0' x2='28' y2='60' stroke='%23D4AF37' stroke-width='1' opacity='0.5'/%3E%3Cpath d='M 15 5 L 22 15 L 15 25 L 8 15 Z' fill='none' stroke='%23800020' stroke-width='0.8' opacity='0.7'/%3E%3Ccircle cx='15' cy='15' r='2' fill='%23D4AF37'/%3E%3Cpath d='M 15 35 L 22 45 L 15 55 L 8 45 Z' fill='none' stroke='%23800020' stroke-width='0.8' opacity='0.7'/%3E%3Ccircle cx='15' cy='45' r='2' fill='%23D4AF37'/%3E%3Ccircle cx='15' cy='30' r='1.5' fill='%23800020' opacity='0.7'/%3E%3Ccircle cx='15' cy='60' r='1.5' fill='%23800020' opacity='0.7'/%3E%3C/svg%3E")`,
        backgroundRepeat: 'repeat-y',
        backgroundPosition: 'left'
      }}></div>
      <div className="absolute top-0 right-0 bottom-0 w-[30px] pointer-events-none select-none z-0" style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 30 60' width='30' height='60'%3E%3Cline x1='2' y1='0' x2='2' y2='60' stroke='%23D4AF37' stroke-width='1' opacity='0.5'/%3E%3Cline x1='28' y1='0' x2='28' y2='60' stroke='%23D4AF37' stroke-width='1' opacity='0.5'/%3E%3Cpath d='M 15 5 L 22 15 L 15 25 L 8 15 Z' fill='none' stroke='%23800020' stroke-width='0.8' opacity='0.7'/%3E%3Ccircle cx='15' cy='15' r='2' fill='%23D4AF37'/%3E%3Cpath d='M 15 35 L 22 45 L 15 55 L 8 45 Z' fill='none' stroke='%23800020' stroke-width='0.8' opacity='0.7'/%3E%3Ccircle cx='15' cy='45' r='2' fill='%23D4AF37'/%3E%3Ccircle cx='15' cy='30' r='1.5' fill='%23800020' opacity='0.7'/%3E%3Ccircle cx='15' cy='60' r='1.5' fill='%23800020' opacity='0.7'/%3E%3C/svg%3E")`,
        backgroundRepeat: 'repeat-y',
        backgroundPosition: 'right'
      }}></div>

      {/* ClipPath Definition for pointed Mughal arch */}
      <svg width="0" height="0" className="absolute">
        <defs>
          <clipPath id="arch-clip" clipPathUnits="objectBoundingBox">
            <path d="M 0.5,0 C 0.38,0.06 0,0.18 0,0.4 L 0,1 L 1,1 L 1,0.4 C 1,0.18 0.62,0.06 0.5,0 Z" />
          </clipPath>
        </defs>
      </svg>

      {/* 3. HERO & ARCH INTERACTION MAIN AREA */}
      <main className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-12 lg:pt-10 lg:pb-20 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center z-10">

        {/* Subtle Luxury Watermark Shapes (Indian Geometric Art Motifs) */}
        <MandalaWatermark className="absolute w-[650px] h-[650px] pointer-events-none -translate-x-1/2 left-[40%] top-1/2 -translate-y-1/2 select-none animate-[spin_180s_linear_infinite] z-0" />

        {/* Ornate corner mandala matching the screenshot perfectly */}
        <CornerMandala className="absolute w-44 h-44 pointer-events-none left-0 bottom-0 select-none z-0" />

        {/* Left Column: Hero Copy Typography */}
        <div className="lg:col-span-5 space-y-6 z-10 text-center lg:text-left">
          <div className="space-y-4">
            <h1 className="font-serif text-[42px] sm:text-[54px] tracking-tight text-[#1a1a1a] leading-[1.2] font-semibold max-w-[500px]">
              Heritage For All: Curated Collections for Everyone.
            </h1>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 pt-4">
            <Link
              href="/products"
              className="w-full sm:w-auto bg-[#7a0d24] text-white px-7 py-3 rounded-full font-semibold tracking-wider text-xs uppercase shadow-md hover:bg-[#800020] transition-all text-center"
            >
              EXPLORE ALL
            </Link>
            <Link
              href="/category/new"
              className="w-full sm:w-auto bg-[#004f4f] text-white px-7 py-3 rounded-full font-semibold tracking-wider text-xs uppercase shadow-md hover:bg-[#005F60] transition-all text-center"
            >
              NEW ARRIVALS
            </Link>
          </div>
        </div>

        {/* Center Column: Traditional Arch Silhouette Showcase */}
        <div className="lg:col-span-4 flex justify-center z-10">
          {/* Mughal pointed arch container with gold outline border */}
          <div className="relative p-2 w-[310px] aspect-[2/3] bg-white shadow-2xl rounded-t-[50%] transition-transform duration-500 hover:scale-[1.02]">
            {/* The gold border overlay */}
            <div className="absolute inset-0 z-20 pointer-events-none p-1">
              <svg className="w-full h-full" viewBox="0 0 100 150" preserveAspectRatio="none">
                <path
                  d="M 50,1 C 38,10 1,28 1,60 L 1,149 L 99,149 L 99,60 C 99,28 62,10 50,1 Z"
                  fill="none"
                  stroke="#D4AF37"
                  strokeWidth="2.5"
                />
              </svg>
            </div>

            {/* The clipped image */}
            <div
              className="w-full h-full overflow-hidden bg-[#cd0028] relative group"
              style={{ clipPath: 'url(#arch-clip)' }}
            >
              <div className="absolute inset-0 bg-gradient-to-t from-[#800020]/20 via-transparent to-transparent z-20 pointer-events-none"></div>
              {archImages.map((src, idx) => (
                <div 
                  key={idx} 
                  className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${currentArchImage === idx ? 'opacity-100 z-10' : 'opacity-0 z-0'}`}
                >
                  <Image
                    src={src}
                    alt={`Heritage Display ${idx + 1}`}
                    fill
                    sizes="300px"
                    priority={idx === 0}
                    className="object-cover object-bottom scale-105 group-hover:scale-110 transition-transform duration-700"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Boutique Preview Card Showcase (ShowcaseCard) */}
        <div className="lg:col-span-3 flex justify-center z-10 mt-8 lg:mt-8">
          <div className="w-full max-w-[440px] bg-[#FDF9F2] border border-[#D4AF37]/20 rounded-2xl shadow-xl overflow-hidden font-sans text-[#2A2A2A] relative">
            {/* Background Corner Mandalas for Variety */}
            <CornerMandala className="absolute w-36 h-36 pointer-events-none left-0 bottom-0 select-none z-0 opacity-20" />
            <CornerMandala className="absolute w-36 h-36 pointer-events-none right-0 bottom-0 select-none z-0 transform scale-x-[-1] opacity-20" />

            {/* Top Hanging Mandala Pendant Accent (Preserved SVG Version) */}
            {/*
            <div className="w-full flex justify-center absolute top-0 inset-x-0 pointer-events-none z-20 pt-[2px]">
              <svg viewBox="0 0 500 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-[320px] h-auto opacity-90 drop-shadow-md">
                <path d="M 50 20 Q 250 50 450 20" stroke="#800020" strokeWidth="3" fill="none" />
                <path d="M 50 28 Q 250 58 450 28" stroke="#800020" strokeWidth="1.5" fill="none" strokeDasharray="4 4" />
                
                <g transform="translate(250, 40)">
                  <path d="M 0 0 C 15 20, 20 40, 0 65 C -20 40, -15 20, 0 0 Z" fill="#800020" />
                  <path d="M 0 10 C 8 25, 10 35, 0 55 C -10 35, -8 25, 0 10 Z" fill="#FDF9F2" />
                  <path d="M 0 20 C 25 25, 35 45, 15 60 C 10 45, 0 35, 0 20 Z" fill="#800020" />
                  <path d="M 0 20 C -25 25, -35 45, -15 60 C -10 45, 0 35, 0 20 Z" fill="#800020" />
                  <path d="M 15 30 C 40 10, 60 40, 30 65" stroke="#800020" strokeWidth="2.5" fill="none" strokeLinecap="round" />
                  <path d="M -15 30 C -40 10, -60 40, -30 65" stroke="#800020" strokeWidth="2.5" fill="none" strokeLinecap="round" />
                  <circle cx="0" cy="72" r="3" fill="#800020" />
                  <circle cx="30" cy="72" r="2.5" fill="#800020" />
                  <circle cx="-30" cy="72" r="2.5" fill="#800020" />
                </g>
                
                <g transform="translate(150, 32)">
                  <path d="M 0 0 L 0 30" stroke="#800020" strokeWidth="1.5" strokeDasharray="3 3" />
                  <path d="M 0 30 C 10 40, 10 50, 0 60 C -10 50, -10 40, 0 30 Z" fill="#800020" />
                  <circle cx="0" cy="65" r="2" fill="#800020" />
                </g>
                
                <g transform="translate(100, 25)">
                  <path d="M 0 0 L 0 20" stroke="#800020" strokeWidth="1.5" strokeDasharray="3 3" />
                  <path d="M 0 20 C 8 28, 8 38, 0 45 C -8 38, -8 28, 0 20 Z" fill="#800020" />
                  <circle cx="0" cy="50" r="2" fill="#800020" />
                </g>
                
                <g transform="translate(350, 32)">
                  <path d="M 0 0 L 0 30" stroke="#800020" strokeWidth="1.5" strokeDasharray="3 3" />
                  <path d="M 0 30 C 10 40, 10 50, 0 60 C -10 50, -10 40, 0 30 Z" fill="#800020" />
                  <circle cx="0" cy="65" r="2" fill="#800020" />
                </g>
                
                <g transform="translate(400, 25)">
                  <path d="M 0 0 L 0 20" stroke="#800020" strokeWidth="1.5" strokeDasharray="3 3" />
                  <path d="M 0 20 C 8 28, 8 38, 0 45 C -8 38, -8 28, 0 20 Z" fill="#800020" />
                  <circle cx="0" cy="50" r="2" fill="#800020" />
                </g>

                <path d="M 50 20 C 40 10, 20 30, 40 40" stroke="#800020" strokeWidth="2.5" fill="none" strokeLinecap="round" />
                <path d="M 450 20 C 460 10, 480 30, 460 40" stroke="#800020" strokeWidth="2.5" fill="none" strokeLinecap="round" />
              </svg>
            </div>
            */}

            {/* Top Nav in Card */}
            <div className="w-full bg-[#7a0d24] text-white py-3 px-6 flex justify-between items-center z-30 relative rounded-t-2xl font-sans text-[10px] uppercase tracking-widest font-semibold">
              <span onClick={() => setActiveCategory(activeCategory === 'men' ? 'all' : 'men')} className={`cursor-pointer transition-colors hover:text-[#D4AF37] ${activeCategory === 'men' ? 'text-[#D4AF37]' : ''}`}>MEN</span>
              <span onClick={() => setActiveCategory(activeCategory === 'women' ? 'all' : 'women')} className={`cursor-pointer transition-colors hover:text-[#D4AF37] ${activeCategory === 'women' ? 'text-[#D4AF37]' : ''}`}>WOMEN</span>
              <span onClick={() => setActiveCategory(activeCategory === 'teens' ? 'all' : 'teens')} className={`cursor-pointer transition-colors hover:text-[#D4AF37] ${activeCategory === 'teens' ? 'text-[#D4AF37]' : ''}`}>TEENS</span>
            </div>

            {/* SECTION 1: TOP GALLERY ROW */}
            <div className="px-4 sm:px-5 pb-3 pt-6 space-y-3 relative z-10 bg-[#FDF9F2] transition-all duration-300">
              <div className="grid grid-cols-3 gap-3">
                {currentData.topItems.map((item, idx) => (
                  <div key={idx} className="text-center group cursor-pointer flex flex-col items-center">
                    <div className="w-16 h-16 rounded-md overflow-hidden bg-gray-200 shadow-sm border border-black/5 relative">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={item.img}
                        alt={item.name}
                        className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    <p className="text-[10px] font-medium text-gray-800 mt-2 tracking-tight leading-tight w-16">{item.name}</p>
                  </div>
                ))}
              </div>

              {/* SECTION 2: EXQUISITE JEWELRY MIDDLE ROW */}
              <div className="space-y-2 pt-1">
                <h3 className="text-center font-serif text-[16px] font-medium tracking-wide text-[#00334e]">
                  {currentData.heading}
                </h3>

                <div className="grid grid-cols-3 gap-3">
                  {currentData.bottomItems.map((item, idx) => (
                    <Link href="/collection" key={idx} className="text-center group cursor-pointer flex flex-col items-center">
                      <div className="w-16 h-16 rounded-md overflow-hidden bg-gray-200 shadow-sm border border-black/5 relative">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={item.img}
                          alt={item.name}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      </div>
                      <p className="text-[10px] font-medium text-gray-800 mt-2 tracking-tight leading-tight w-16">{item.name}</p>
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            {/* Decorative Ornate Separator Line */}
            <div className="w-full relative h-10 flex items-center justify-center my-2">
              <div className="absolute inset-0 w-full h-full opacity-30 flex items-center overflow-hidden">
                <div className="w-full h-6" style={{
                  backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 40 40' width='40' height='40'%3E%3Cpath d='M20 5 L25 10 L20 15 L15 10 Z' fill='none' stroke='%23D4AF37' stroke-width='0.5'/%3E%3Cpath d='M20 25 L25 30 L20 35 L15 30 Z' fill='none' stroke='%23D4AF37' stroke-width='0.5'/%3E%3Cpath d='M5 20 L10 25 L15 20 L10 15 Z' fill='none' stroke='%23D4AF37' stroke-width='0.5'/%3E%3Cpath d='M35 20 L30 25 L25 20 L30 15 Z' fill='none' stroke='%23D4AF37' stroke-width='0.5'/%3E%3Ccircle cx='20' cy='20' r='18' fill='none' stroke='%23D4AF37' stroke-width='0.2' stroke-dasharray='1 1'/%3E%3C/svg%3E")`,
                  backgroundRepeat: 'repeat-x',
                  backgroundPosition: 'center'
                }}></div>
              </div>

              <div className="relative z-10 bg-[#FDF9F2] px-2 flex items-center justify-center">
                <svg width="24" height="24" viewBox="0 0 40 40" className="transform rotate-45 shadow-sm">
                  <rect x="2" y="2" width="36" height="36" fill="#FDF9F2" />
                  <rect x="4" y="4" width="32" height="32" fill="#800020" fillOpacity="0.05" stroke="#800020" strokeWidth="1" />
                  <rect x="8" y="8" width="24" height="24" fill="#800020" />
                  <circle cx="20" cy="20" r="5" fill="#FDF9F2" />
                  <circle cx="20" cy="20" r="2" fill="#800020" />
                  <path d="M20 2 L22 8 L20 12 L18 8 Z" fill="#FDF9F2" />
                  <path d="M20 38 L22 32 L20 28 L18 32 Z" fill="#FDF9F2" />
                  <path d="M2 20 L8 18 L12 20 L8 22 Z" fill="#FDF9F2" />
                  <path d="M38 20 L32 18 L28 20 L32 22 Z" fill="#FDF9F2" />
                </svg>
              </div>

              <div className="absolute top-1 w-full h-[1px] bg-gradient-to-r from-transparent via-[#D4AF37]/40 to-transparent"></div>
              <div className="absolute bottom-1 w-full h-[1px] bg-gradient-to-r from-transparent via-[#D4AF37]/40 to-transparent"></div>
            </div>

            {/* SECTION 3: MINI FOOTER LINER & SIGNUP */}
            <div className="px-5 pt-3 pb-5 space-y-4">
              <div className="grid grid-cols-12 gap-1 text-[10.5px] font-medium text-gray-700 tracking-tight leading-relaxed">
                {/* Col 1 */}
                <div className="col-span-3 flex flex-col space-y-0.5">
                  <p className="hover:text-[#800020] cursor-pointer">About Us</p>
                  <p className="hover:text-[#800020] cursor-pointer">About Us</p>
                  <p className="hover:text-[#800020] cursor-pointer">FAQ</p>
                  <p className="hover:text-[#800020] cursor-pointer">shipping</p>
                  <p className="hover:text-[#800020] cursor-pointer">Terms</p>
                </div>
                {/* Col 2 */}
                <div className="col-span-3 flex flex-col space-y-0.5">
                  <p className="hover:text-[#800020] cursor-pointer">Contact</p>
                  <p className="hover:text-[#800020] cursor-pointer">Contact</p>
                  <p className="hover:text-[#800020] cursor-pointer">Ebansans</p>
                  <p className="hover:text-[#800020] cursor-pointer">Terms</p>
                </div>
                {/* Col 3 */}
                <div className="col-span-2 flex flex-col space-y-0.5">
                  <p className="hover:text-[#800020] cursor-pointer">Blog</p>
                  <p className="hover:text-[#800020] cursor-pointer">Blogs</p>
                  <p className="hover:text-[#800020] cursor-pointer">shipping</p>
                  <p className="hover:text-[#800020] cursor-pointer">Press</p>
                </div>

                {/* Newsletter Input */}
                <div className="col-span-4 flex flex-col space-y-2">
                  <p className="text-[10px] font-bold text-gray-800 tracking-wider">Newsletter Sign up</p>
                  <p className="text-[9px] text-gray-600 leading-tight">Sign up for family news.</p>
                  <div className="flex items-center bg-transparent border-b border-gray-400 h-6 pl-0 pr-0">
                    <input
                      type="email"
                      placeholder="Typer your email"
                      className="w-full text-[10px] h-full focus:outline-none text-gray-700 bg-transparent"
                    />
                  </div>

                  {/* Social Icons exactly matching alignment */}
                  <div className="flex items-center space-x-2 pt-1.5 text-[#800020]">
                    <div className="w-[18px] h-[18px] rounded-full bg-[#800020] flex items-center justify-center cursor-pointer hover:bg-[#600018] transition-colors shadow-sm">
                      <FacebookIcon className="w-2.5 h-2.5 text-white" />
                    </div>
                    <div className="w-[18px] h-[18px] rounded-full bg-[#800020] flex items-center justify-center cursor-pointer hover:bg-[#600018] transition-colors shadow-sm">
                      <InstagramIcon className="w-2.5 h-2.5 text-white" />
                    </div>
                    <div className="w-[18px] h-[18px] rounded-full bg-[#800020] flex items-center justify-center cursor-pointer hover:bg-[#600018] transition-colors shadow-sm">
                      <span className="text-white text-[9px] font-bold">✕</span>
                    </div>
                    <div className="w-[18px] h-[18px] rounded-full bg-[#800020] flex items-center justify-center cursor-pointer hover:bg-[#600018] transition-colors shadow-sm">
                      <YoutubeIcon className="w-2.5 h-2.5 text-white" />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Ornate Traditional Border Stamp Bottom Pattern Trim */}
            <div className="w-full relative flex flex-col">
              {/* The serrated leaves pattern */}
              <div className="w-full h-6 relative z-10" style={{
                backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 30' width='18' height='22.5'%3E%3Cpath d='M12 2 L14 7 L17 6 L16 10 L20 10 L18 14 L22 16 L18 19 L21 23 L16 23 L16 27 L12 24 L8 27 L8 23 L3 23 L6 19 L2 16 L6 14 L4 10 L8 10 L7 6 L10 7 Z' fill='%23800020'/%3E%3Cpath d='M12 6 C 12 6, 7 13, 7 20 C 7 24, 17 24, 17 20 C 17 13, 12 6, 12 6 Z' fill='%23FDF9F2'/%3E%3Cpath d='M12 9 C 12 9, 9 14, 9 19 C 9 21, 15 21, 15 19 C 15 14, 12 9, 12 9 Z' fill='%23800020'/%3E%3Ccircle cx='12' cy='16' r='1.5' fill='%23FDF9F2'/%3E%3C/svg%3E")`,
                backgroundRepeat: 'repeat-x',
                backgroundPosition: 'bottom'
              }}></div>

              {/* Thick textured band */}
              <div className="w-full h-[26px] bg-[#C29B62] relative z-0 border-t-2 border-b-2 border-[#800020] shadow-[inset_0_2px_4px_rgba(0,0,0,0.1)] overflow-hidden flex flex-col justify-between">
                <div className="absolute inset-0 opacity-15" style={{ backgroundImage: `radial-gradient(#000 1px, transparent 1px)`, backgroundSize: '3px 3px' }}></div>
                <div className="w-full h-[1px] bg-[#800020] opacity-40 mt-[1px]"></div>
                <div className="w-full h-[1px] bg-[#800020] opacity-40 mb-[1px]"></div>
              </div>

              {/* Final thick red bottom lip */}
              <div className="w-full h-1.5 bg-[#800020]"></div>
            </div>

          </div>
        </div>

      </main>

      {/* 4. LOWER HIGHLIGHTS GRID - 4 CARDS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 lg:pt-12 pb-16 relative z-20">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {[
            {
              title: 'Men',
              subtitle: "MEN'S COLLECTION",
              img: 'https://images.unsplash.com/photo-1596568259929-c8c366ff5d5e?auto=format&fit=crop&q=80&w=400',
              link: '/category/men'
            },
            {
              title: 'Women',
              subtitle: "WOMEN'S COLLECTION",
              img: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&q=80&w=400',
              link: '/category/women'
            },
            {
              title: 'Genz & GENZ +',
              subtitle: "CONTEMPORARY-COLLECTION",
              img: 'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&q=80&w=400',
              link: '/category/youth'
            },
            {
              title: 'Home & CraFTs',
              subtitle: "HOME & CRAFTS",
              img: 'https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&q=80&w=400',
              link: '/category/home-crafts'
            },
            {
              title: 'Vintage Watches',
              subtitle: "HERITAGE TIMEPIECES",
              img: 'https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?auto=format&fit=crop&q=80&w=400',
              link: '/collection'
            },
            {
              title: 'Artisan Gifts',
              subtitle: "HANDCRAFTED & LOVABLE",
              img: 'https://images.unsplash.com/photo-1606760227091-3dd870d97f1d?auto=format&fit=crop&q=80&w=400',
              link: '/category/gifts'
            },
            {
              title: 'Bridal Bangles',
              subtitle: "COMPLETE WEDDING SETS",
              img: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&q=80&w=400',
              link: '/category/jewelry'
            },
            {
              title: 'Natural Beauty',
              subtitle: "PURE AYURVEDIC SKINCARE",
              img: 'https://images.unsplash.com/photo-1556228578-0d85b1a4d571?auto=format&fit=crop&q=80&w=400',
              link: '/category/beauty'
            },
            {
              title: 'Festive Decor',
              subtitle: "LUXE HOME AESTHETICS",
              img: 'https://images.unsplash.com/photo-1605518216938-7c31b7b14ad0?auto=format&fit=crop&q=80&w=400',
              link: '/category/decor'
            },
            {
              title: 'Indo-Western',
              subtitle: "GEN-Z FUSION WEAR",
              img: 'https://images.unsplash.com/photo-1550614000-4b95d4ed7676?auto=format&fit=crop&q=80&w=400',
              link: '/category/fusion'
            },
            {
              title: 'Royal Fragrance',
              subtitle: "ARTISANAL ATTAR & OUD",
              img: 'https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&q=80&w=400',
              link: '/category/fragrance'
            },
            {
              title: 'Heritage Footwear',
              subtitle: "TRADITIONAL MOJARIS",
              img: 'https://images.unsplash.com/photo-1595950653106-6c9ebd614c3a?auto=format&fit=crop&q=80&w=400',
              link: '/category/footwear'
            }
          ].map((card, idx: number) => (
            <div key={idx} className="group cursor-pointer">
              <Link
                href={card.link}
                className="block bg-gray-900 rounded-[1.5rem] overflow-hidden shadow-lg relative h-[380px] w-full"
              >
                <Image
                  src={card.img}
                  alt={card.title}
                  fill
                  sizes="300px"
                  className="object-cover group-hover:scale-105 transition-transform duration-700 opacity-90"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent"></div>
                <div className="absolute bottom-0 left-0 right-0 p-5 text-center flex flex-col items-center justify-end h-full text-white">
                  <h3 className="font-serif text-3xl mb-1 text-[#f5f5f5]">
                    {card.title}
                  </h3>
                  <p className="text-[10px] tracking-widest font-semibold uppercase mb-3">
                    {card.subtitle}
                  </p>
                  <span className="text-[10px] uppercase font-bold tracking-widest border-b border-white pb-0.5 hover:text-[#D4AF37] hover:border-[#D4AF37] transition-colors">
                    SHOP NOW &gt;
                  </span>
                </div>
              </Link>
              {/* Reflection Effect */}
              <div className="h-16 w-full mt-1 overflow-hidden opacity-30 origin-top transform scale-y-[-1] rounded-[1.5rem] blur-[1px]">
                 <Image
                  src={card.img}
                  alt={card.title + " reflection"}
                  width={400}
                  height={380}
                  className="object-cover w-full h-[380px]"
                />
              </div>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
}
