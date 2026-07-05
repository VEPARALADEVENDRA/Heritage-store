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
        className="bg-[#f5f5f7] text-[#86868b] text-[12px] pt-4 pb-6 w-full font-sans leading-relaxed fixed bottom-0 left-0 -z-10"
      >
        <div className="container mx-auto px-4 max-w-[980px]">

          {/* Top Disclaimer Section */}
          <div className="border-b border-[#d2d2d7] pb-4 mb-5 space-y-2 text-[11px]">
            <p>
              *No Cost EMI is available with the purchase of an <Link href="#" className="underline text-[#515154] hover:text-[#1d1d1f]">eligible product</Link> made using qualifying cards on 3- or 6-month tenures from most leading card issuers. Monthly pricing is rounded to the nearest rupee. Exact pricing will be provided by your card issuer, subject to your card issuer&apos;s terms and conditions. Minimum order spend applies as per your card issuer&apos;s threshold. No Cost EMI is not available to business customers and cannot be combined with Heritage Store for Education or Corporate Employee Purchase Plan pricing. Card eligibility is subject to terms and conditions between you and your card issuer. Offer may be revised or withdrawn at any time without any prior notice. <Link href="#" className="underline text-[#515154] hover:text-[#1d1d1f]">Terms apply</Link>.
            </p>
            <p>A subscription is required for Heritage TV.</p>
            <p>Features are subject to change. Some features, applications and services may not be available in all regions or all languages.</p>
          </div>

          {/* Links Directory */}
          <div className="grid grid-cols-1 md:grid-cols-5 gap-y-8 md:gap-y-0 gap-x-4 mb-8 text-[12px]">

            {/* Col 1 */}
            <div>
              <h3 className="font-semibold text-[#1d1d1f] mb-2">Shop and Learn</h3>
              <ul className="space-y-2 mb-6">
                <li><Link href="#" className="hover:text-[#1d1d1f] transition-colors">Store</Link></li>
                <li><Link href="#" className="hover:text-[#1d1d1f] transition-colors">Sarees</Link></li>
                <li><Link href="#" className="hover:text-[#1d1d1f] transition-colors">Kurtas</Link></li>
                <li><Link href="#" className="hover:text-[#1d1d1f] transition-colors">Jewelry</Link></li>
                <li><Link href="#" className="hover:text-[#1d1d1f] transition-colors">Crafts</Link></li>
                <li><Link href="#" className="hover:text-[#1d1d1f] transition-colors">Ethnic Footwear</Link></li>
                <li><Link href="#" className="hover:text-[#1d1d1f] transition-colors">Home Decor</Link></li>
                <li><Link href="#" className="hover:text-[#1d1d1f] transition-colors">Indian Art</Link></li>
                <li><Link href="#" className="hover:text-[#1d1d1f] transition-colors">Pooja Essentials</Link></li>
                <li><Link href="#" className="hover:text-[#1d1d1f] transition-colors">Gift Cards</Link></li>
              </ul>
              <h3 className="font-semibold text-[#1d1d1f] mb-2">Heritage Wallet</h3>
              <ul className="space-y-2">
                <li><Link href="#" className="hover:text-[#1d1d1f] transition-colors">Wallet</Link></li>
              </ul>
            </div>

            {/* Col 2 */}
            <div>
              <h3 className="font-semibold text-[#1d1d1f] mb-2">Account</h3>
              <ul className="space-y-2 mb-6">
                <li><Link href="#" className="hover:text-[#1d1d1f] transition-colors">Manage Your Heritage Account</Link></li>
                <li><Link href="#" className="hover:text-[#1d1d1f] transition-colors">Heritage Store Account</Link></li>
                <li><Link href="#" className="hover:text-[#1d1d1f] transition-colors">iCloud.com</Link></li>
              </ul>
              <h3 className="font-semibold text-[#1d1d1f] mb-2">Entertainment</h3>
              <ul className="space-y-2">
                <li><Link href="#" className="hover:text-[#1d1d1f] transition-colors">Heritage One</Link></li>
                <li><Link href="#" className="hover:text-[#1d1d1f] transition-colors">Heritage TV</Link></li>
                <li><Link href="#" className="hover:text-[#1d1d1f] transition-colors">Heritage Music</Link></li>
                <li><Link href="#" className="hover:text-[#1d1d1f] transition-colors">Heritage Arcade</Link></li>
                <li><Link href="#" className="hover:text-[#1d1d1f] transition-colors">Heritage Fitness+</Link></li>
                <li><Link href="#" className="hover:text-[#1d1d1f] transition-colors">Heritage Podcasts</Link></li>
                <li><Link href="#" className="hover:text-[#1d1d1f] transition-colors">Heritage Books</Link></li>
                <li><Link href="#" className="hover:text-[#1d1d1f] transition-colors">App Store</Link></li>
              </ul>
            </div>

            {/* Col 3 */}
            <div>
              <h3 className="font-semibold text-[#1d1d1f] mb-2">Heritage Store</h3>
              <ul className="space-y-2">
                <li><Link href="#" className="hover:text-[#1d1d1f] transition-colors">Find a Store</Link></li>
                <li><Link href="#" className="hover:text-[#1d1d1f] transition-colors">Genius Bar</Link></li>
                <li><Link href="#" className="hover:text-[#1d1d1f] transition-colors">Today at Heritage</Link></li>
                <li><Link href="#" className="hover:text-[#1d1d1f] transition-colors">Group Reservations</Link></li>
                <li><Link href="#" className="hover:text-[#1d1d1f] transition-colors">Heritage Camp</Link></li>
                <li><Link href="#" className="hover:text-[#1d1d1f] transition-colors">Heritage Trade In</Link></li>
                <li><Link href="#" className="hover:text-[#1d1d1f] transition-colors">Ways to Buy</Link></li>
                <li><Link href="#" className="hover:text-[#1d1d1f] transition-colors">Recycling Programme</Link></li>
                <li><Link href="#" className="hover:text-[#1d1d1f] transition-colors">Order Status</Link></li>
                <li><Link href="#" className="hover:text-[#1d1d1f] transition-colors">Shopping Help</Link></li>
              </ul>
            </div>

            {/* Col 4 */}
            <div>
              <h3 className="font-semibold text-[#1d1d1f] mb-2">For Business</h3>
              <ul className="space-y-2 mb-6">
                <li><Link href="#" className="hover:text-[#1d1d1f] transition-colors">Heritage and Business</Link></li>
                <li><Link href="#" className="hover:text-[#1d1d1f] transition-colors">Shop for Business</Link></li>
              </ul>
              <h3 className="font-semibold text-[#1d1d1f] mb-2">For Education</h3>
              <ul className="space-y-2 mb-6">
                <li><Link href="#" className="hover:text-[#1d1d1f] transition-colors">Heritage and Education</Link></li>
                <li><Link href="#" className="hover:text-[#1d1d1f] transition-colors">Shop for Education</Link></li>
                <li><Link href="#" className="hover:text-[#1d1d1f] transition-colors">Shop for University</Link></li>
              </ul>
              <h3 className="font-semibold text-[#1d1d1f] mb-2">For Healthcare</h3>
              <ul className="space-y-2 mb-6">
                <li><Link href="#" className="hover:text-[#1d1d1f] transition-colors">Heritage and Healthcare</Link></li>
              </ul>
              <h3 className="font-semibold text-[#1d1d1f] mb-2">For Government</h3>
              <ul className="space-y-2">
                <li><Link href="#" className="hover:text-[#1d1d1f] transition-colors">Heritage and Government</Link></li>
              </ul>
            </div>

            {/* Col 5 */}
            <div>
              <h3 className="font-semibold text-[#1d1d1f] mb-2">Heritage Values</h3>
              <ul className="space-y-2 mb-6">
                <li><Link href="#" className="hover:text-[#1d1d1f] transition-colors">Accessibility</Link></li>
                <li><Link href="#" className="hover:text-[#1d1d1f] transition-colors">Education</Link></li>
                <li><Link href="#" className="hover:text-[#1d1d1f] transition-colors">Environment</Link></li>
                <li><Link href="#" className="hover:text-[#1d1d1f] transition-colors">Privacy</Link></li>
                <li><Link href="#" className="hover:text-[#1d1d1f] transition-colors">Supply Chain Innovation</Link></li>
              </ul>
              <h3 className="font-semibold text-[#1d1d1f] mb-2">About Heritage</h3>
              <ul className="space-y-2">
                <li><Link href="#" className="hover:text-[#1d1d1f] transition-colors">Newsroom</Link></li>
                <li><Link href="#" className="hover:text-[#1d1d1f] transition-colors">Heritage Leadership</Link></li>
                <li><Link href="#" className="hover:text-[#1d1d1f] transition-colors">Career Opportunities</Link></li>
                <li><Link href="#" className="hover:text-[#1d1d1f] transition-colors">Investors</Link></li>
                <li><Link href="#" className="hover:text-[#1d1d1f] transition-colors">Ethics & Compliance</Link></li>
                <li><Link href="#" className="hover:text-[#1d1d1f] transition-colors">Events</Link></li>
                <li><Link href="#" className="hover:text-[#1d1d1f] transition-colors">Contact Heritage</Link></li>
              </ul>
            </div>
          </div>

          {/* Bottom Section */}
          <div className="border-b border-[#d2d2d7] pb-4 mb-4">
            <p>
              More ways to shop: <Link href="#" className="text-[#0066cc] underline">Find a Heritage Store</Link> or <Link href="#" className="text-[#0066cc] underline">other retailer</Link> near you. Or call 000800 040 1966.
            </p>
          </div>

          <div className="flex flex-col md:flex-row md:items-center text-[#86868b]">
            <p className="mb-2 md:mb-0 md:mr-8">
              Copyright &copy; 2026 Heritage Inc. All rights reserved.
            </p>
            <div className="flex flex-wrap text-[#515154] flex-1">
              <Link href="#" className="hover:text-[#1d1d1f] transition-colors pr-3 border-r border-[#d2d2d7]">Privacy Policy</Link>
              <Link href="#" className="hover:text-[#1d1d1f] transition-colors px-3 border-r border-[#d2d2d7]">Terms of Use</Link>
              <Link href="#" className="hover:text-[#1d1d1f] transition-colors px-3 border-r border-[#d2d2d7]">Sales Policy</Link>
              <Link href="#" className="hover:text-[#1d1d1f] transition-colors px-3 border-r border-[#d2d2d7]">Legal</Link>
              <Link href="#" className="hover:text-[#1d1d1f] transition-colors pl-3">Site Map</Link>
            </div>
            <div className="mt-2 md:mt-0">
              <Link href="#" className="hover:text-[#1d1d1f] transition-colors text-[#515154]">India</Link>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
