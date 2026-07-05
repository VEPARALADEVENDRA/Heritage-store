import { Product } from '../components/ProductCard';

export const categories = [
  { id: 'festive-kurtas', name: 'Festive Kurtas', image: '/images/festive_kurta_1781634155608.png' },
  { id: 'heritage-sarees', name: 'Heritage Sarees', image: '/images/heritage_saree_1781634166607.png' },
  { id: 'handloom-crafts', name: 'Handloom Crafts', image: '/images/handloom_crafts_1781634177990.png' },
  { id: 'bridal-jewelry', name: 'Bridal Jewelry', image: '/images/bridal_jewelry_1781634188742.png' },
  { id: 'ethnic-footwear', name: 'Ethnic Footwear', image: '/images/ethnic_footwear_1781634202982.png' },
  { id: 'home-decor', name: 'Festive Decor', image: '/images/festive_decor_1781634213640.png' },
  { id: 'mens-sherwanis', name: 'Mens Sherwanis', image: '/images/festive_kurta_1781634155608.png' },
  { id: 'traditional-dupattas', name: 'Handloom Dupattas', image: '/images/heritage_saree_1781634166607.png' },
  { id: 'indian-art', name: 'Indian Art & Paintings', image: '/images/handloom_crafts_1781634177990.png' },
  { id: 'pooja-essentials', name: 'Pooja Essentials', image: '/images/festive_decor_1781634213640.png' },
];

export const mockProducts: Product[] = [
  // SAREES
  { id: 'p1', categoryId: 'heritage-sarees', title: 'Banarasi Silk Handwoven Saree', price: 12500, originalPrice: 18000, rating: 4.8, reviews: 124, image: '/images/heritage_saree_1781634166607.png', isAuthentic: true, stockStatus: 'low_stock' },
  { id: 'p5', categoryId: 'heritage-sarees', title: 'Kanjeevaram Pure Silk Saree', price: 24000, originalPrice: 32000, rating: 4.7, reviews: 89, image: '/images/heritage_saree_1781634166607.png', isAuthentic: true, stockStatus: 'low_stock' },
  { id: 's3', categoryId: 'heritage-sarees', title: 'Chanderi Cotton Silk Saree', price: 4500, originalPrice: 7000, rating: 4.5, reviews: 210, image: '/images/heritage_saree_1781634166607.png', isAuthentic: true, stockStatus: 'in_stock' },
  { id: 's4', categoryId: 'heritage-sarees', title: 'Paithani Handloom Saree', price: 18500, originalPrice: 25000, rating: 4.9, reviews: 56, image: '/images/heritage_saree_1781634166607.png', isAuthentic: true, stockStatus: 'in_stock' },
  { id: 's5', categoryId: 'heritage-sarees', title: 'Tussar Silk Floral Saree', price: 8900, originalPrice: 12000, rating: 4.4, reviews: 34, image: '/images/heritage_saree_1781634166607.png', isAuthentic: false, stockStatus: 'in_stock' },

  // KURTAS
  { id: 'p2', categoryId: 'festive-kurtas', title: 'Men\'s Silk Blend Kurta Set', price: 2499, originalPrice: 4999, rating: 4.5, reviews: 856, image: '/images/festive_kurta_1781634155608.png', isAuthentic: true, stockStatus: 'in_stock' },
  { id: 'p6', categoryId: 'festive-kurtas', title: 'Embroidered Sherwani for Groom', price: 35000, originalPrice: 45000, rating: 4.6, reviews: 42, image: '/images/festive_kurta_1781634155608.png', isAuthentic: true, stockStatus: 'in_stock' },
  { id: 'k3', categoryId: 'festive-kurtas', title: 'Cotton Solid Pathani Suit', price: 1899, originalPrice: 3500, rating: 4.2, reviews: 412, image: '/images/festive_kurta_1781634155608.png', isAuthentic: false, stockStatus: 'in_stock' },
  { id: 'k4', categoryId: 'festive-kurtas', title: 'Lucknowi Chikankari Kurta', price: 3200, originalPrice: 5000, rating: 4.8, reviews: 128, image: '/images/festive_kurta_1781634155608.png', isAuthentic: true, stockStatus: 'low_stock' },
  { id: 'k5', categoryId: 'festive-kurtas', title: 'Designer Asymmetric Kurta', price: 4500, originalPrice: 6500, rating: 4.3, reviews: 88, image: '/images/festive_kurta_1781634155608.png', isAuthentic: false, stockStatus: 'in_stock' },

  // JEWELRY
  { id: 'p3', categoryId: 'bridal-jewelry', title: 'Kundan Choker Necklace Set', price: 8990, originalPrice: 15000, rating: 4.9, reviews: 342, image: '/images/bridal_jewelry_1781634188742.png', isAuthentic: true, stockStatus: 'in_stock' },
  { id: 'j2', categoryId: 'bridal-jewelry', title: 'Temple Gold Plated Set', price: 5400, originalPrice: 8000, rating: 4.6, reviews: 231, image: '/images/bridal_jewelry_1781634188742.png', isAuthentic: false, stockStatus: 'in_stock' },
  { id: 'j3', categoryId: 'bridal-jewelry', title: 'Polki Bridal Heavy Necklace', price: 15000, originalPrice: 22000, rating: 4.8, reviews: 45, image: '/images/bridal_jewelry_1781634188742.png', isAuthentic: true, stockStatus: 'low_stock' },
  { id: 'j4', categoryId: 'bridal-jewelry', title: 'Antique Finish Jhumkas', price: 1200, originalPrice: 2000, rating: 4.5, reviews: 890, image: '/images/bridal_jewelry_1781634188742.png', isAuthentic: false, stockStatus: 'in_stock' },

  // FOOTWEAR
  { id: 'p4', categoryId: 'ethnic-footwear', title: 'Handcrafted Mojari Footwear', price: 1299, originalPrice: 2499, rating: 4.3, reviews: 56, image: '/images/ethnic_footwear_1781634202982.png', isAuthentic: false, stockStatus: 'in_stock' },
  { id: 'f2', categoryId: 'ethnic-footwear', title: 'Leather Kolhapuri Chappal', price: 899, originalPrice: 1500, rating: 4.4, reviews: 320, image: '/images/ethnic_footwear_1781634202982.png', isAuthentic: true, stockStatus: 'in_stock' },
  { id: 'f3', categoryId: 'ethnic-footwear', title: 'Embroidered Velvet Jutti', price: 1500, originalPrice: 2500, rating: 4.7, reviews: 145, image: '/images/ethnic_footwear_1781634202982.png', isAuthentic: false, stockStatus: 'in_stock' },
  { id: 'f4', categoryId: 'ethnic-footwear', title: 'Bridal Wedding Heels', price: 2200, originalPrice: 4000, rating: 4.6, reviews: 89, image: '/images/ethnic_footwear_1781634202982.png', isAuthentic: false, stockStatus: 'low_stock' },

  // DECOR
  { id: 'p7', categoryId: 'home-decor', title: 'Brass Diya Stand for Pooja', price: 850, originalPrice: 1500, rating: 4.8, reviews: 1205, image: '/images/festive_decor_1781634213640.png', isAuthentic: true, stockStatus: 'in_stock' },
  { id: 'd2', categoryId: 'home-decor', title: 'Handpainted Terracotta Vases', price: 1200, originalPrice: 2000, rating: 4.5, reviews: 340, image: '/images/festive_decor_1781634213640.png', isAuthentic: true, stockStatus: 'in_stock' },
  { id: 'd3', categoryId: 'home-decor', title: 'Urli Bowl with Floating Candles', price: 2100, originalPrice: 3500, rating: 4.9, reviews: 512, image: '/images/festive_decor_1781634213640.png', isAuthentic: true, stockStatus: 'low_stock' },
  { id: 'd4', categoryId: 'home-decor', title: 'Toran Door Hanging', price: 450, originalPrice: 800, rating: 4.2, reviews: 890, image: '/images/festive_decor_1781634213640.png', isAuthentic: false, stockStatus: 'in_stock' },

  // CRAFTS
  { id: 'p8', categoryId: 'handloom-crafts', title: 'Handloom Cotton Ikat Kurti', price: 1199, originalPrice: 2199, rating: 4.4, reviews: 312, image: '/images/handloom_crafts_1781634177990.png', isAuthentic: true, stockStatus: 'in_stock' },
  { id: 'c2', categoryId: 'handloom-crafts', title: 'Block Print Table Runner', price: 750, originalPrice: 1200, rating: 4.6, reviews: 150, image: '/images/handloom_crafts_1781634177990.png', isAuthentic: true, stockStatus: 'in_stock' },
  { id: 'c3', categoryId: 'handloom-crafts', title: 'Kalamkari Wall Art Canvas', price: 3500, originalPrice: 5000, rating: 4.8, reviews: 75, image: '/images/handloom_crafts_1781634177990.png', isAuthentic: true, stockStatus: 'in_stock' },
  { id: 'c4', categoryId: 'handloom-crafts', title: 'Woven Bamboo Basket Set', price: 950, originalPrice: 1800, rating: 4.3, reviews: 220, image: '/images/handloom_crafts_1781634177990.png', isAuthentic: true, stockStatus: 'in_stock' },
];

