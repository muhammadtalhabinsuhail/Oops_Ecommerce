import { useState } from 'react';
import { Link } from 'wouter';
import { Heart, ShoppingCart, Trash2, Star } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { toast } from 'sonner';

const INITIAL_WISHLIST = [
  { id: 1, name: 'Sony WH-1000XM5 Headphones', price: 279.99, originalPrice: 399.99, rating: 4.7, reviews: 5421, image: 'https://picsum.photos/seed/w1/300/300', brand: 'Sony', inStock: true },
  { id: 2, name: 'Nike Air Max 270 Running Shoes', price: 89.99, originalPrice: 129.99, rating: 4.5, reviews: 3210, image: 'https://picsum.photos/seed/w2/300/300', brand: 'Nike', inStock: true },
  { id: 3, name: 'KitchenAid Artisan Stand Mixer 5Qt', price: 299.99, originalPrice: 499.99, rating: 4.8, reviews: 6543, image: 'https://picsum.photos/seed/w3/300/300', brand: 'KitchenAid', inStock: true },
  { id: 4, name: 'Canon EOS R50 Mirrorless Camera', price: 679.99, originalPrice: 899.99, rating: 4.6, reviews: 987, image: 'https://picsum.photos/seed/w4/300/300', brand: 'Canon', inStock: false },
  { id: 5, name: 'Dyson V15 Detect Cordless Vacuum', price: 499.99, originalPrice: 749.99, rating: 4.6, reviews: 3456, image: 'https://picsum.photos/seed/w5/300/300', brand: 'Dyson', inStock: true },
  { id: 6, name: 'Apple AirPods Pro (2nd Gen)', price: 199.99, originalPrice: 249.99, rating: 4.8, reviews: 12500, image: 'https://picsum.photos/seed/w6/300/300', brand: 'Apple', inStock: true },
];

export default function Wishlist() {
  const [items, setItems] = useState(INITIAL_WISHLIST);

  const remove = (id: number) => {
    setItems(i => i.filter(x => x.id !== id));
    toast.success('Removed from wishlist');
  };

  const moveToCart = (item: typeof INITIAL_WISHLIST[0]) => {
    setItems(i => i.filter(x => x.id !== item.id));
    toast.success(`${item.name} added to cart!`);
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
        {/* Header */}
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-xl bg-rose-50 flex items-center justify-center">
            <Heart size={20} className="text-rose-500 fill-rose-500" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-slate-900">My Wishlist</h1>
            <p className="text-sm text-slate-500">{items.length} saved items</p>
          </div>
        </div>

        {items.length === 0 ? (
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-16 text-center">
            <div className="w-20 h-20 rounded-full bg-rose-50 flex items-center justify-center mx-auto mb-4">
              <Heart size={36} className="text-rose-300" />
            </div>
            <h2 className="text-lg font-bold text-slate-900 mb-2">Your wishlist is empty</h2>
            <p className="text-slate-500 text-sm mb-6">Save items you love by clicking the heart icon on any product</p>
            <Link href="/products">
              <button className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold px-8 py-3 rounded-xl transition-all text-sm">Browse Products</button>
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {items.map(item => (
              <div key={item.id} className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden group hover:shadow-md transition-shadow">
                <Link href={`/product/${item.id}`}>
                  <div className="aspect-video overflow-hidden bg-slate-50">
                    <img src={item.image} alt={item.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                  </div>
                </Link>
                <div className="p-4">
                  <p className="text-[10px] text-indigo-500 font-bold uppercase tracking-wider mb-0.5">{item.brand}</p>
                  <Link href={`/product/${item.id}`}>
                    <h3 className="text-sm font-semibold text-slate-800 line-clamp-2 hover:text-indigo-700 mb-2 leading-snug">{item.name}</h3>
                  </Link>
                  <div className="flex items-center gap-1 mb-2">
                    {Array.from({ length: 5 }).map((_, i) => <Star key={i} size={11} className={i < Math.floor(item.rating) ? 'fill-amber-400 text-amber-400' : 'text-slate-200 fill-slate-200'} />)}
                    <span className="text-[10px] text-slate-400 ml-1">({item.reviews.toLocaleString()})</span>
                  </div>
                  <div className="flex items-center gap-2 mb-3">
                    <span className="text-base font-bold text-slate-900">${item.price.toFixed(2)}</span>
                    <span className="text-sm text-slate-400 line-through">${item.originalPrice.toFixed(2)}</span>
                    {!item.inStock && <span className="text-xs text-red-500 font-semibold ml-auto">Out of Stock</span>}
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => moveToCart(item)}
                      disabled={!item.inStock}
                      className="flex-1 flex items-center justify-center gap-1.5 bg-indigo-600 hover:bg-indigo-700 disabled:bg-slate-200 disabled:text-slate-400 text-white text-xs font-semibold py-2.5 rounded-xl transition-all"
                    >
                      <ShoppingCart size={13} /> {item.inStock ? 'Move to Cart' : 'Unavailable'}
                    </button>
                    <button onClick={() => remove(item.id)} className="p-2.5 rounded-xl border border-slate-200 text-slate-400 hover:border-red-300 hover:bg-red-50 hover:text-red-500 transition-all">
                      <Trash2 size={15} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
      <Footer />
    </div>
  );
}
