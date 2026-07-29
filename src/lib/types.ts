// Mirrors backend DTOs 1:1 for full end-to-end type safety.

// ─────────────────────────────────────────────────────────────
// Products
// ─────────────────────────────────────────────────────────────

export interface ProductSummary {
  id: number;
  name: string;
  slug: string;
  price: number;
  originalPrice: number | null;
  discount: number;
  rating: number;
  reviewCount: number;
  image: string;
  brand: string | null;
  category: string;
  badge: string | null;
  inStock: boolean;
}

export interface SpecificationItem {
  key: string;
  value: string;
}

export interface ReviewItem {
  id: number;
  user: string;
  avatar: string;
  rating: number;
  date: string;
  title: string | null;
  comment: string | null;
  helpful: number;
  verified: boolean;
}

export interface ProductDetail extends ProductSummary {
  sku: string;
  description: string | null;
  stockCount: number;
  categorySlug: string;
  images: string[];
  specifications: SpecificationItem[];
  reviews: ReviewItem[];
}

// ─────────────────────────────────────────────────────────────
// Pagination
// ─────────────────────────────────────────────────────────────

export interface PagedResult<T> {
  items: T[];
  page: number;
  pageSize: number;
  totalItems: number;
  totalPages: number;
}

// ─────────────────────────────────────────────────────────────
// Categories
// ─────────────────────────────────────────────────────────────

export interface CategoryItem {
  id: number;
  name: string;
  slug: string;
  icon: string | null;
  color: string | null;
  productCount: number;
}

// ─────────────────────────────────────────────────────────────
// Home Page
// ─────────────────────────────────────────────────────────────

export interface HeroSlideItem {
  id: number;
  title: string;
  subtitle: string | null;
  badge: string | null;
  ctaText: string;
  ctaLink: string;
  bgClasses: string | null;
}

export interface TestimonialItem {
  id: number;
  name: string;
  rating: number;
  text: string | null;
  date: string;
  verified: boolean;
}

export interface HomeFeed {
  heroSlides: HeroSlideItem[];
  categories: CategoryItem[];
  featuredProducts: ProductSummary[];
  bestSellers: ProductSummary[];
  newArrivals: ProductSummary[];
  flashSale: ProductSummary[];
  brands: string[];
  testimonials: TestimonialItem[];
}

// ─────────────────────────────────────────────────────────────
// Product Card Mapper
// ─────────────────────────────────────────────────────────────

export interface ProductCardShape {
  id: number;
  name: string;
  price: number;
  originalPrice: number;
  discount: number;
  rating: number;
  reviews: number;
  image: string;
  brand: string;
  category: string;
  badge?: string;
  inStock: boolean;
}

export function toProductCardShape(
  p: ProductSummary
): ProductCardShape {
  return {
    id: p.id,
    name: p.name,
    price: p.price,
    originalPrice: p.originalPrice ?? p.price,
    discount: p.discount,
    rating: p.rating,
    reviews: p.reviewCount,
    image: p.image,
    brand: p.brand ?? '',
    category: p.category,
    badge: p.badge ?? undefined,
    inStock: p.inStock,
  };
}

// ─────────────────────────────────────────────────────────────
// Cart
// ─────────────────────────────────────────────────────────────

export interface CartItem {
  cartItemId: number;
  productId: number;
  name: string;
  slug: string;
  image: string;
  brand: string | null;
  price: number;
  originalPrice: number | null;
  quantity: number;
  lineTotal: number;
  inStock: boolean;
  stockCount: number;
}

export interface Cart {
  cartId: number;
  items: CartItem[];
  itemCount: number;
  subtotal: number;
  originalSubtotal: number;
  discount: number;
}

// ─────────────────────────────────────────────────────────────
// Wishlist (Optional Future Use)
// ─────────────────────────────────────────────────────────────

export interface WishlistItem extends ProductSummary {
  addedAt?: string;
}

// ─────────────────────────────────────────────────────────────
// Search
// ─────────────────────────────────────────────────────────────

export interface SearchResult {
  products: ProductSummary[];
  totalResults: number;
}