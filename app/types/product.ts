export type ProductSize = 'XS' | 'S' | 'M' | 'L' | 'XL' | 'XXL' | '36' | '37' | '38' | '39' | '40' | '41' | '42' | '43' | '44' | 'STD';

export type GenderSection = 'woman' | 'man' | 'kids' | 'home' | 'unisex';

export interface ProductColor {
  name: string;
  hex: string;
  image: string;
}

export interface ProductVariant {
  sku: string;
  colorName: string;
  colorHex: string;
  size: ProductSize;
  stock: number;
  priceDelta?: number;
}

export interface Product {
  id: string;
  slug: string;
  referenceCode: string;
  title: string;
  subtitle: string;
  description: string;
  composition: string;
  careInstructions: string[];
  price: number;
  originalPrice?: number;
  discountPercentage?: number;
  currency: 'TRY';
  categorySlug: string;
  categoryName: string;
  brandSlug: string;
  brandName: string;
  gender: GenderSection;
  images: string[];
  colors: ProductColor[];
  sizes: ProductSize[];
  variants: ProductVariant[];
  tags: string[];
  isNew: boolean;
  isFeatured: boolean;
  isBestseller: boolean;
  rating: number;
  reviewCount: number;
  createdAt: string;
}

export interface Category {
  id: string;
  slug: string;
  name: string;
  gender: GenderSection;
  description: string;
  image: string;
  productCount: number;
  subcategories: string[];
}

export interface Brand {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  description: string;
  editorialNote: string;
  coverImage: string;
  productCount: number;
}

export interface Campaign {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  badge: string;
  discountLabel: string;
  bannerImage: string;
  startsAt: string;
  endsAt: string;
  featuredProductIds: string[];
}

export interface Banner {
  id: string;
  title: string;
  subtitle: string;
  eyebrow: string;
  ctaLabel: string;
  ctaLink: string;
  image: string;
  mobileImage: string;
  theme: 'light' | 'dark';
  placement: 'hero' | 'editorial' | 'strip';
  order: number;
}

export type ProductSortOption =
  | 'featured'
  | 'newest'
  | 'price_asc'
  | 'price_desc'
  | 'rating';

export interface ProductFilterParams {
  category?: string;
  brand?: string;
  gender?: GenderSection;
  search?: string;
  minPrice?: number;
  maxPrice?: number;
  size?: string;
  color?: string;
  isNew?: boolean;
  onSale?: boolean;
  sort?: ProductSortOption;
  page?: number;
  limit?: number;
}
