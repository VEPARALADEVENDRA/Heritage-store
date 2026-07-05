import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <div className="flex flex-col w-full pt-[44px] bg-white">



      {/* TOP FULL WIDTH CARDS (Perfect as-is) */}

      {/* SECTION 1: SAREES */}
      <section className="w-full h-[600px] md:h-[700px] bg-gradient-to-b from-[#ffffff] to-[#f5f5f7] flex flex-col items-center pt-16 overflow-hidden text-center mb-4 md:mb-5">
        <h1 className="text-[40px] md:text-[56px] font-semibold tracking-tight text-[#1d1d1f] leading-none mb-2 z-10">
          Heritage Sarees
        </h1>
        <h2 className="text-[20px] md:text-[28px] font-normal tracking-tight text-[#1d1d1f] mb-5 z-10">
          Tradition woven in every thread.
        </h2>
        <div className="flex items-center gap-4 z-10">
          <Link href="/category/heritage-sarees" className="bg-[#0071e3] text-white px-5 py-2 rounded-full text-[15px] font-medium hover:bg-[#0077ed] transition-colors">
            Learn more
          </Link>
          <Link href="/category/heritage-sarees" className="border border-[#0071e3] text-[#0071e3] px-5 py-2 rounded-full text-[15px] font-medium hover:bg-[#0071e3] hover:text-white transition-colors">
            Buy
          </Link>
        </div>
        <div className="relative w-full max-w-[800px] flex-1 mt-8 md:mt-12">
          <Image
            src="/images/model_saree_v5.png"
            alt="Heritage Sarees"
            fill
            className="object-contain object-bottom mix-blend-multiply"
          />
        </div>
      </section>

      {/* SECTION 2: KURTAS */}
      <section className="w-full h-[600px] md:h-[700px] bg-gradient-to-b from-[#f5f9fd] to-[#e8f2fa] flex flex-col items-center pt-16 overflow-hidden text-center mb-4 md:mb-5">
        <h1 className="text-[40px] md:text-[56px] font-semibold tracking-tight text-[#1d1d1f] leading-none mb-2 z-10">
          Festive Kurtas
        </h1>
        <h2 className="text-[20px] md:text-[28px] font-normal tracking-tight text-[#1d1d1f] mb-5 z-10">
          Elegance for every occasion.
        </h2>
        <div className="flex items-center gap-4 z-10">
          <Link href="/category/festive-kurtas" className="bg-[#0071e3] text-white px-5 py-2 rounded-full text-[15px] font-medium hover:bg-[#0077ed] transition-colors">
            Learn more
          </Link>
          <Link href="/category/festive-kurtas" className="border border-[#0071e3] text-[#0071e3] px-5 py-2 rounded-full text-[15px] font-medium hover:bg-[#0071e3] hover:text-white transition-colors">
            Buy
          </Link>
        </div>
        <div className="relative w-full max-w-[800px] flex-1 mt-8 md:mt-12">
          <Image
            src="/images/model_sherwani_v2.png"
            alt="Festive Kurtas"
            fill
            className="object-contain object-bottom mix-blend-multiply"
          />
        </div>
      </section>

      {/* 3-CARD PER ROW 3D FLOATING SHOWCASE */}
      <div className="w-full max-w-[2000px] mx-auto grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-5 px-4 md:px-5 mb-5">

        {/* Card 1 */}
        <section className="relative h-[480px] md:h-[500px] w-full bg-transparent flex flex-col items-center pt-10 group [perspective:1000px]">
          <div className="relative z-20 flex flex-col items-center text-center px-6 mb-4">
            <h3 className="text-[28px] md:text-[32px] font-semibold tracking-tight text-[#1d1d1f] leading-none mb-4 transition-transform duration-500 group-hover:-translate-y-2">
              Bridal Jewelry
            </h3>
            <Link href="/category/bridal-jewelry" className="bg-[#0071e3] text-white px-5 py-2 rounded-full text-[14px] font-medium hover:bg-[#0077ed] transition-all shadow-sm">
              Learn more
            </Link>
          </div>
          <div className="absolute bottom-0 w-[85%] h-[70%] transition-all duration-700 ease-out [transform-style:preserve-3d] group-hover:[transform:rotateY(-12deg)_rotateX(4deg)_scale(1.08)] origin-bottom z-10 mix-blend-multiply brightness-[1.04] contrast-[1.04]">
            <Image src="/images/bridal_jewelry_1781634188742.png" alt="Bridal Jewelry" fill className="object-contain object-bottom" />
          </div>
          {/* Floating Specs */}
          <div className="absolute bottom-24 left-4 md:left-8 opacity-0 group-hover:opacity-100 transition-all duration-700 delay-100 translate-y-4 group-hover:translate-y-0 flex flex-col gap-2 pointer-events-none z-30">
            <span className="text-[10px] uppercase tracking-widest font-semibold text-[#1d1d1f] bg-white/95 backdrop-blur-md px-3 py-1.5 rounded-md shadow-sm border border-[#e5e5ea]">Kundan Set</span>
            <span className="text-[10px] uppercase tracking-widest font-semibold text-[#1d1d1f] bg-white/95 backdrop-blur-md px-3 py-1.5 rounded-md shadow-sm border border-[#e5e5ea]">24K Plated</span>
          </div>
        </section>

        {/* Card 2 */}
        <section className="relative h-[480px] md:h-[500px] w-full bg-transparent flex flex-col items-center pt-10 group [perspective:1000px]">
          <div className="relative z-20 flex flex-col items-center text-center px-6 mb-4">
            <h3 className="text-[28px] md:text-[32px] font-semibold tracking-tight text-[#1d1d1f] leading-none mb-4 transition-transform duration-500 group-hover:-translate-y-2">
              Handloom Crafts
            </h3>
            <Link href="/category/handloom-crafts" className="bg-[#0071e3] text-white px-5 py-2 rounded-full text-[14px] font-medium hover:bg-[#0077ed] transition-all shadow-sm">
              Learn more
            </Link>
          </div>
          <div className="absolute bottom-0 w-[85%] h-[70%] transition-all duration-700 ease-out [transform-style:preserve-3d] group-hover:[transform:rotateY(12deg)_rotateX(4deg)_scale(1.08)] origin-bottom z-10 mix-blend-multiply brightness-[1.04] contrast-[1.04]">
            <Image src="/images/handloom_crafts_1781634177990.png" alt="Handloom Crafts" fill className="object-contain object-bottom" />
          </div>
          {/* Floating Specs */}
          <div className="absolute bottom-24 right-4 md:right-8 opacity-0 group-hover:opacity-100 transition-all duration-700 delay-100 translate-y-4 group-hover:translate-y-0 flex flex-col gap-2 pointer-events-none z-30 items-end">
            <span className="text-[10px] uppercase tracking-widest font-semibold text-[#1d1d1f] bg-white/95 backdrop-blur-md px-3 py-1.5 rounded-md shadow-sm border border-[#e5e5ea]">Terracotta</span>
            <span className="text-[10px] uppercase tracking-widest font-semibold text-[#1d1d1f] bg-white/95 backdrop-blur-md px-3 py-1.5 rounded-md shadow-sm border border-[#e5e5ea]">Hand Painted</span>
          </div>
        </section>

        {/* Card 3 */}
        <section className="relative h-[480px] md:h-[500px] w-full bg-transparent flex flex-col items-center pt-10 group [perspective:1000px]">
          <div className="relative z-20 flex flex-col items-center text-center px-6 mb-4">
            <h3 className="text-[28px] md:text-[32px] font-semibold tracking-tight text-[#1d1d1f] leading-none mb-4 transition-transform duration-500 group-hover:-translate-y-2">
              Ethnic Footwear
            </h3>
            <Link href="/category/ethnic-footwear" className="bg-[#0071e3] text-white px-5 py-2 rounded-full text-[14px] font-medium hover:bg-[#0077ed] transition-all shadow-sm">
              Learn more
            </Link>
          </div>
          <div className="absolute bottom-0 w-[85%] h-[70%] transition-all duration-700 ease-out [transform-style:preserve-3d] group-hover:[transform:rotateY(-12deg)_rotateX(4deg)_scale(1.08)] origin-bottom z-10 mix-blend-multiply brightness-[1.04] contrast-[1.04]">
            <Image src="/images/ethnic_footwear_1781634202982.png" alt="Ethnic Footwear" fill className="object-contain object-bottom" />
          </div>
          {/* Floating Specs */}
          <div className="absolute bottom-24 left-4 md:left-8 opacity-0 group-hover:opacity-100 transition-all duration-700 delay-100 translate-y-4 group-hover:translate-y-0 flex flex-col gap-2 pointer-events-none z-30">
            <span className="text-[10px] uppercase tracking-widest font-semibold text-[#1d1d1f] bg-white/95 backdrop-blur-md px-3 py-1.5 rounded-md shadow-sm border border-[#e5e5ea]">Pure Leather</span>
            <span className="text-[10px] uppercase tracking-widest font-semibold text-[#1d1d1f] bg-white/95 backdrop-blur-md px-3 py-1.5 rounded-md shadow-sm border border-[#e5e5ea]">Zari Weave</span>
          </div>
        </section>

        {/* Card 4 */}
        <section className="relative h-[480px] md:h-[500px] w-full bg-transparent flex flex-col items-center pt-10 group [perspective:1000px]">
          <div className="relative z-20 flex flex-col items-center text-center px-6 mb-4">
            <h3 className="text-[28px] md:text-[32px] font-semibold tracking-tight text-[#1d1d1f] leading-none mb-4 transition-transform duration-500 group-hover:-translate-y-2">
              Festive Decor
            </h3>
            <Link href="/category/home-decor" className="bg-[#0071e3] text-white px-5 py-2 rounded-full text-[14px] font-medium hover:bg-[#0077ed] transition-all shadow-sm">
              Learn more
            </Link>
          </div>
          <div className="absolute bottom-0 w-[85%] h-[70%] transition-all duration-700 ease-out [transform-style:preserve-3d] group-hover:[transform:rotateY(12deg)_rotateX(4deg)_scale(1.08)] origin-bottom z-10 mix-blend-multiply brightness-[1.04] contrast-[1.04]">
            <Image src="/images/festive_decor_1781634213640.png" alt="Festive Decor" fill className="object-contain object-bottom" />
          </div>
          {/* Floating Specs */}
          <div className="absolute bottom-24 right-4 md:right-8 opacity-0 group-hover:opacity-100 transition-all duration-700 delay-100 translate-y-4 group-hover:translate-y-0 flex flex-col gap-2 pointer-events-none z-30 items-end">
            <span className="text-[10px] uppercase tracking-widest font-semibold text-[#1d1d1f] bg-white/95 backdrop-blur-md px-3 py-1.5 rounded-md shadow-sm border border-[#e5e5ea]">Brass Finish</span>
            <span className="text-[10px] uppercase tracking-widest font-semibold text-[#1d1d1f] bg-white/95 backdrop-blur-md px-3 py-1.5 rounded-md shadow-sm border border-[#e5e5ea]">Antique Set</span>
          </div>
        </section>

        {/* Card 5: Sherwanis */}
        <section className="relative h-[480px] md:h-[500px] w-full bg-transparent flex flex-col items-center pt-10 group [perspective:1000px]">
          <div className="relative z-20 flex flex-col items-center text-center px-6 mb-4">
            <h3 className="text-[28px] md:text-[32px] font-semibold tracking-tight text-[#1d1d1f] leading-none mb-4 transition-transform duration-500 group-hover:-translate-y-2">
              Mens Sherwanis
            </h3>
            <Link href="/category/mens-sherwanis" className="bg-[#0071e3] text-white px-5 py-2 rounded-full text-[14px] font-medium hover:bg-[#0077ed] transition-all shadow-sm">
              Learn more
            </Link>
          </div>
          <div className="absolute bottom-0 w-[85%] h-[70%] transition-all duration-700 ease-out [transform-style:preserve-3d] group-hover:[transform:rotateY(-12deg)_rotateX(4deg)_scale(1.08)] origin-bottom z-10 mix-blend-multiply brightness-[1.04] contrast-[1.04]">
            <Image src="/images/model_sherwani_v3.png" alt="Mens Sherwanis" fill className="object-contain object-bottom" />
          </div>
          {/* Floating Specs */}
          <div className="absolute bottom-24 left-4 md:left-8 opacity-0 group-hover:opacity-100 transition-all duration-700 delay-100 translate-y-4 group-hover:translate-y-0 flex flex-col gap-2 pointer-events-none z-30">
            <span className="text-[10px] uppercase tracking-widest font-semibold text-[#1d1d1f] bg-white/95 backdrop-blur-md px-3 py-1.5 rounded-md shadow-sm border border-[#e5e5ea]">Raw Silk</span>
            <span className="text-[10px] uppercase tracking-widest font-semibold text-[#1d1d1f] bg-white/95 backdrop-blur-md px-3 py-1.5 rounded-md shadow-sm border border-[#e5e5ea]">Zardosi Work</span>
          </div>
        </section>

        {/* Card 6: Dupattas */}
        <section className="relative h-[480px] md:h-[500px] w-full bg-transparent flex flex-col items-center pt-10 group [perspective:1000px]">
          <div className="relative z-20 flex flex-col items-center text-center px-6 mb-4">
            <h3 className="text-[28px] md:text-[32px] font-semibold tracking-tight text-[#1d1d1f] leading-none mb-4 transition-transform duration-500 group-hover:-translate-y-2">
              Dupattas
            </h3>
            <Link href="/category/traditional-dupattas" className="bg-[#0071e3] text-white px-5 py-2 rounded-full text-[14px] font-medium hover:bg-[#0077ed] transition-all shadow-sm">
              Learn more
            </Link>
          </div>
          <div className="absolute bottom-0 w-[85%] h-[70%] transition-all duration-700 ease-out [transform-style:preserve-3d] group-hover:[transform:rotateY(12deg)_rotateX(4deg)_scale(1.08)] origin-bottom z-10 mix-blend-multiply brightness-[1.04] contrast-[1.04]">
            <Image src="/images/model_saree_v3.png" alt="Dupattas" fill className="object-contain object-bottom" />
          </div>
          {/* Floating Specs */}
          <div className="absolute bottom-24 right-4 md:right-8 opacity-0 group-hover:opacity-100 transition-all duration-700 delay-100 translate-y-4 group-hover:translate-y-0 flex flex-col gap-2 pointer-events-none z-30 items-end">
            <span className="text-[10px] uppercase tracking-widest font-semibold text-[#1d1d1f] bg-white/95 backdrop-blur-md px-3 py-1.5 rounded-md shadow-sm border border-[#e5e5ea]">Banarasi Blend</span>
            <span className="text-[10px] uppercase tracking-widest font-semibold text-[#1d1d1f] bg-white/95 backdrop-blur-md px-3 py-1.5 rounded-md shadow-sm border border-[#e5e5ea]">Woven Motif</span>
          </div>
        </section>

        {/* Card 7 */}
        <section className="relative h-[480px] md:h-[500px] w-full bg-transparent flex flex-col items-center pt-10 group [perspective:1000px]">
          <div className="relative z-20 flex flex-col items-center text-center px-6 mb-4">
            <h3 className="text-[28px] md:text-[32px] font-semibold tracking-tight text-[#1d1d1f] leading-none mb-4 transition-transform duration-500 group-hover:-translate-y-2">
              Indian Art
            </h3>
            <Link href="/category/indian-art" className="bg-[#0071e3] text-white px-5 py-2 rounded-full text-[14px] font-medium hover:bg-[#0077ed] transition-all shadow-sm">
              Learn more
            </Link>
          </div>
          <div className="absolute bottom-0 w-[85%] h-[70%] transition-all duration-700 ease-out [transform-style:preserve-3d] group-hover:[transform:rotateY(-12deg)_rotateX(4deg)_scale(1.08)] origin-bottom z-10 mix-blend-multiply brightness-[1.04] contrast-[1.04]">
            <Image src="/images/handloom_crafts_1781634177990.png" alt="Indian Art" fill className="object-contain object-bottom" />
          </div>
          {/* Floating Specs */}
          <div className="absolute bottom-24 left-4 md:left-8 opacity-0 group-hover:opacity-100 transition-all duration-700 delay-100 translate-y-4 group-hover:translate-y-0 flex flex-col gap-2 pointer-events-none z-30">
            <span className="text-[10px] uppercase tracking-widest font-semibold text-[#1d1d1f] bg-white/95 backdrop-blur-md px-3 py-1.5 rounded-md shadow-sm border border-[#e5e5ea]">Canvas Print</span>
            <span className="text-[10px] uppercase tracking-widest font-semibold text-[#1d1d1f] bg-white/95 backdrop-blur-md px-3 py-1.5 rounded-md shadow-sm border border-[#e5e5ea]">Folk Origin</span>
          </div>
        </section>

        {/* Card 8 */}
        <section className="relative h-[480px] md:h-[500px] w-full bg-transparent flex flex-col items-center pt-10 group [perspective:1000px]">
          <div className="relative z-20 flex flex-col items-center text-center px-6 mb-4">
            <h3 className="text-[28px] md:text-[32px] font-semibold tracking-tight text-[#1d1d1f] leading-none mb-4 transition-transform duration-500 group-hover:-translate-y-2">
              Pooja Essentials
            </h3>
            <Link href="/category/pooja-essentials" className="bg-[#0071e3] text-white px-5 py-2 rounded-full text-[14px] font-medium hover:bg-[#0077ed] transition-all shadow-sm">
              Learn more
            </Link>
          </div>
          <div className="absolute bottom-0 w-[85%] h-[70%] transition-all duration-700 ease-out [transform-style:preserve-3d] group-hover:[transform:rotateY(12deg)_rotateX(4deg)_scale(1.08)] origin-bottom z-10 mix-blend-multiply brightness-[1.04] contrast-[1.04]">
            <Image src="/images/festive_decor_1781634213640.png" alt="Pooja Essentials" fill className="object-contain object-bottom" />
          </div>
          {/* Floating Specs */}
          <div className="absolute bottom-24 right-4 md:right-8 opacity-0 group-hover:opacity-100 transition-all duration-700 delay-100 translate-y-4 group-hover:translate-y-0 flex flex-col gap-2 pointer-events-none z-30 items-end">
            <span className="text-[10px] uppercase tracking-widest font-semibold text-[#1d1d1f] bg-white/95 backdrop-blur-md px-3 py-1.5 rounded-md shadow-sm border border-[#e5e5ea]">Copper Set</span>
            <span className="text-[10px] uppercase tracking-widest font-semibold text-[#1d1d1f] bg-white/95 backdrop-blur-md px-3 py-1.5 rounded-md shadow-sm border border-[#e5e5ea]">Hand Polished</span>
          </div>
        </section>

      </div>

    </div>
  );
}
