import { useState } from 'react';
import { Link } from 'wouter';
import { Heart, ShoppingCart, Star } from 'lucide-react';
import { toast } from 'sonner';

interface Product {
  id: number | string;
  name: string;
  price: number;
  originalPrice?: number;
  discount?: number;
  rating: number;
  reviews: number;
  image: string;
  badge?: string;
  inStock?: boolean;
  brand?: string;
}

export default function ProductCard({ product }: { product: Product }) {
  const [wishlisted, setWishlisted] = useState(false);
  const [hovered, setHovered] = useState(false);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    toast.success(`${product.name} added to cart!`);
  };

  const handleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    setWishlisted(w => !w);
    toast.success(wishlisted ? 'Removed from wishlist' : 'Added to wishlist!');
  };

  const discountPct = product.discount ?? (product.originalPrice ? Math.round((1 - product.price / product.originalPrice) * 100) : 0);

  return (
    <Link href={`/product/${product.id}`}>
      <div
        className="relative bg-white rounded-2xl border border-slate-100 overflow-hidden transition-all duration-200 cursor-pointer group"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      >
        {/* Badges */}
        <div className="absolute top-2.5 left-2.5 z-10 flex flex-col gap-1.5">
          {discountPct > 0 && (
            <span className="bg-rose-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wide">
              -{discountPct}%
            </span>
          )}
          {product.badge && !discountPct && (
            <span className="bg-indigo-600 text-white text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wide">
              {product.badge}
            </span>
          )}
          {product.inStock === false && (
            <span className="bg-slate-400 text-white text-[10px] font-bold px-2 py-0.5 rounded-full uppercase">
              Out of Stock
            </span>
          )}
        </div>

        {/* Wishlist button */}
        <button
          onClick={handleWishlist}
          className="absolute top-2.5 right-2.5 z-10 w-8 h-8 rounded-full bg-white shadow-md flex items-center justify-center transition-all hover:scale-110"
        >
          <Heart
            size={15}
            className={wishlisted ? 'fill-rose-500 text-rose-500' : 'text-slate-400'}
          />
        </button>

        {/* Image */}
        <div className="aspect-square overflow-hidden bg-slate-50">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
            loading="lazy"
          />
        </div>

        {/* Info */}
        <div className="p-3">
          {product.brand && (
            <p className="text-[10px] text-indigo-500 font-semibold uppercase tracking-wider mb-0.5">{product.brand}</p>
          )}
          <h3 className="text-sm font-medium text-slate-800 line-clamp-2 leading-snug mb-2" title={product.name}>
            {product.name}
          </h3>

          {/* Rating */}
          <div className="flex items-center gap-1 mb-2">
            <div className="flex items-center">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  size={11}
                  className={i < Math.floor(product.rating) ? 'fill-amber-400 text-amber-400' : i < product.rating ? 'fill-amber-200 text-amber-400' : 'text-slate-200 fill-slate-200'}
                />
              ))}
            </div>
            <span className="text-[10px] text-slate-400">({product.reviews.toLocaleString()})</span>
          </div>

          {/* Price */}
          <div className="flex items-end gap-1.5 mb-2.5">
            <span className="text-base font-bold text-slate-900">${product.price.toFixed(2)}</span>
            {product.originalPrice && product.originalPrice > product.price && (
              <span className="text-xs text-slate-400 line-through">${product.originalPrice.toFixed(2)}</span>
            )}
          </div>

          {/* Add to cart
          <button
            onClick={handleAddToCart}
            className="w-full flex items-center justify-center gap-1.5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold transition-all opacity-0 group-hover:opacity-100 translate-y-1 group-hover:translate-y-0 duration-200"
            style={{ transition: 'all 0.2s ease' }}
          >
            <ShoppingCart size={13} />
            Add to Cart
          </button> */}
        </div>
      </div>
    </Link>
  );
}
