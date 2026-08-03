'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { X, Info, ChevronRight, Plus, Play } from 'lucide-react';

export default function WatchConfiguratorPage({ params }: { params: { id: string } }) {
  const [material, setMaterial] = useState('Platinum');
  
  // High-quality AI-generated vintage watch images based on the user's screenshot
  const galleryImages = [
    '/images/vintage_watch_front_1785786515880.png',
    '/images/vintage_watch_side_1785786525161.png',
    '/images/vintage_watch_back_1785786534617.png',
    '/images/vintage_watch_clasp_1785786543744.png',
    '/images/starting_i_need_some_unique_an.mp4',
  ];

  const [mainImage, setMainImage] = useState(galleryImages[0]);

  return (
    <div className="fixed inset-0 z-[9999] w-full h-full flex flex-col bg-white text-[#1a1a1a] font-sans overflow-hidden selection:bg-[#800020] selection:text-white transition-all duration-700 animate-fade-in">
      {/* Import Google's model-viewer script reliably in Next.js */}
      {/* <Script 
        type="module" 
        src="https://ajax.googleapis.com/ajax/libs/model-viewer/3.4.0/model-viewer.min.js" 
        strategy="lazyOnload"
      /> */}

      {/* Top Gray Configurator Section */}
      <div className="flex-1 relative bg-[#eef0f2] w-full flex flex-col overflow-hidden">

        {/* Rolex X-Shaped Background Glow Effect */}
        <div className="absolute inset-0 z-0 pointer-events-none flex items-center justify-center overflow-hidden">
          <div className="absolute w-[200%] h-[200%] bg-[radial-gradient(ellipse_at_center,_rgba(255,255,255,0.7)_0%,_transparent_50%)]"></div>
          {/* Diagonal Light Streak 1 */}
          <div className="absolute w-[150%] h-[20px] bg-white/60 rotate-[15deg] blur-[15px]"></div>
          {/* Diagonal Light Streak 2 */}
          <div className="absolute w-[150%] h-[20px] bg-white/60 -rotate-[15deg] blur-[15px]"></div>
        </div>

        {/* Header */}
        <header className="absolute top-0 left-0 w-full px-12 py-12 flex justify-between items-start z-20">
          <h1 className="text-[54px] md:text-[64px] leading-none font-black tracking-tight text-[#1a1a1a] pt-2">1908</h1>

          <Link href="/collection" className="w-[38px] h-[38px] rounded-full bg-[#e8e8e8] hover:bg-[#dcdcdc] flex items-center justify-center transition-colors cursor-pointer group mt-2">
            <X className="w-4 h-4 text-[#1A1A1A] group-hover:scale-110 transition-transform" strokeWidth={2.5} />
          </Link>
        </header>

        {/* Center Watch Display */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none mt-[-2vh] z-20">
          <div key={mainImage} className="relative w-[400px] h-[400px] md:w-[500px] md:h-[500px] animate-fade-in pointer-events-auto">
            {mainImage.endsWith('.mp4') ? (
              <video 
                src={mainImage}
                className="w-full h-full object-contain mix-blend-multiply scale-110"
                autoPlay
                loop
                muted
                playsInline
              />
            ) : (
              <Image 
                src={mainImage}
                alt="Vintage Rolex 1908 Watch"
                fill
                className="object-contain mix-blend-multiply scale-110"
                priority
              />
            )}
          </div>
        </div>

        {/* Right Thumbnail Gallery */}
        <div className="absolute right-12 top-1/2 -translate-y-1/2 flex flex-col gap-6 z-30">
          {galleryImages.map((img, idx) => {
            const isVideo = img.endsWith('.mp4');
            return (
              <button 
                key={idx}
                onClick={() => setMainImage(img)}
                className={`w-[48px] h-[48px] rounded-full overflow-hidden transition-all duration-300 shadow-sm relative flex items-center justify-center
                  ${mainImage === img ? 'border-[1.5px] border-[#1a1a1a] scale-105' : 'border border-[#d0d0d0] opacity-80 hover:border-[#a0a0a0]'}
                `}
              >
                {/* White background ensures mix-blend-multiply works perfectly inside the circle */}
                <div className="absolute inset-0 bg-white z-0"></div>
                {isVideo ? (
                  <>
                    <video src={img} className="object-cover scale-125 z-10 w-full h-full opacity-50" />
                    <Play className="w-4 h-4 text-gray-800 z-20 absolute" fill="currentColor" />
                  </>
                ) : (
                  <Image src={img} alt={`Thumbnail ${idx}`} fill className="object-cover mix-blend-multiply scale-125 z-10" />
                )}
              </button>
            );
          })}
        </div>

        {/* Bottom UI of Gray Section */}
        <div className="mt-auto mb-8 px-12 flex justify-between items-end relative z-30 w-full">

          {/* Options (Bottom Left) */}
          <div className="space-y-6 pb-2">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <h3 className="font-bold text-[#1a1a1a] text-[15px]">Choose your material</h3>
                <Info className="w-[14px] h-[14px] text-gray-500 cursor-pointer" />
              </div>
              <div className="flex gap-5">
                {['Yellow gold', 'White gold', 'Platinum'].map(mat => (
                  <button
                    key={mat}
                    onClick={() => setMaterial(mat)}
                    className={`text-[13px] font-semibold transition-colors ${material === mat ? 'text-[#1A9C68]' : 'text-gray-500 hover:text-black'}`}
                  >
                    {mat}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Next Button (Bottom Center Absolute) */}
          <div className="absolute left-1/2 -translate-x-1/2 bottom-2">
            <button className="bg-[#111111] text-white px-7 py-2.5 rounded-full text-[13px] font-bold flex items-center gap-1.5 hover:bg-black transition-all">
              Next
              <ChevronRight className="w-3.5 h-3.5" strokeWidth={3} />
            </button>
          </div>
        </div>

      </div>

      {/* Bottom White Summary Bar */}
      <div className="h-[120px] bg-white w-full border-t border-[#e5e5e5] flex justify-between items-center px-12 z-40 shrink-0">

        {/* Left Product Details */}
        <div className="flex flex-col gap-0.5">
          <span className="font-bold text-[13px] text-[#1a1a1a]">1908</span>
          <span className="text-[13px] text-gray-500">Platinum</span>
          <span className="text-[13px] text-gray-500">39 mm, platinum, polished finish</span>
          <div className="flex items-center gap-1.5 mt-0.5">
            <span className="text-[13px] text-gray-500">₹ 3,113,000</span>
            <Info className="w-3.5 h-3.5 text-gray-400 cursor-pointer" />
          </div>
        </div>

        {/* Right Add Button */}
        <button className="w-[38px] h-[38px] rounded-full bg-[#111111] text-white flex items-center justify-center hover:bg-black transition-colors hover:scale-105">
          <Plus className="w-5 h-5" strokeWidth={2.5} />
        </button>

      </div>

    </div>
  );
}
