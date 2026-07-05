import Link from 'next/link';
import Image from 'next/image';
import { Star, ShieldCheck } from 'lucide-react';

export interface Product {
  id: string;
  title: string;
  price: number;
  originalPrice: number;
  rating: number;
  reviews: number;
  image: string;
  categoryId?: string;
  isAuthentic?: boolean;
  stockStatus?: 'in_stock' | 'low_stock' | 'out_of_stock';
}

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const discount = Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100);

  return (
    <Link href={`/product/${product.id}`} className="group block bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow overflow-hidden border border-gray-100 relative">
      {/* Product Image */}
      <div className="relative aspect-[4/5] bg-gray-50 overflow-hidden">
        <Image 
          src={product.image} 
          alt={product.title}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-500"
          sizes="(max-width: 768px) 50vw, 25vw"
        />
        
        {/* Trust Anchor Badge */}
        {product.isAuthentic && (
          <div className="absolute top-1 left-1 md:top-2 md:left-2 bg-white/95 backdrop-blur text-[8px] md:text-[10px] font-bold px-1.5 md:px-2 py-0.5 md:py-1 rounded shadow-sm flex items-center gap-1 text-[var(--brand-heritage)] border border-[var(--brand-heritage)]/20">
            <ShieldCheck className="w-2.5 h-2.5 md:w-3 md:h-3" />
            <span className="hidden sm:inline">100% Authentic</span>
            <span className="sm:hidden">Authentic</span>
          </div>
        )}

        {/* Low Stock Scarcity Trigger */}
        {product.stockStatus === 'low_stock' && (
          <div className="absolute bottom-0 left-0 right-0 bg-[var(--status-urgency)]/95 text-white text-[10px] md:text-xs font-bold text-center py-0.5 md:py-1">
            Only a few left!
          </div>
        )}
      </div>

      {/* Product Info - Compact for Mobile */}
      <div className="p-2 md:p-3 flex flex-col h-[85px] md:h-[96px]">
        <h3 className="text-xs md:text-sm font-medium text-[var(--text-main)] line-clamp-1 mb-0.5">
          {product.title}
        </h3>
        
        {/* Social Proof (Amazon Style) */}
        <div className="flex items-center gap-1 mb-1 md:mb-2 mt-auto">
          <div className="flex items-center text-yellow-500">
            <Star className="w-2.5 h-2.5 md:w-3 md:h-3 fill-current" />
            <span className="text-[9px] md:text-[10px] font-bold ml-0.5 text-gray-700">{product.rating}</span>
          </div>
          <span className="text-[9px] md:text-[10px] text-gray-400">({product.reviews})</span>
        </div>

        {/* Pricing */}
        <div className="flex items-center gap-1.5 md:gap-2 flex-wrap">
          <span className="text-sm md:text-base font-bold text-[var(--text-main)]">
            ₹{product.price.toLocaleString('en-IN')}
          </span>
          <span className="text-[10px] md:text-xs text-gray-400 line-through">
            ₹{product.originalPrice.toLocaleString('en-IN')}
          </span>
          {discount > 0 && (
            <span className="text-[10px] md:text-xs font-bold text-green-600">
              {discount}% OFF
            </span>
          )}
        </div>
      </div>
    </Link>
  );
}
