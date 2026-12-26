import type { Product, ProductFilterParams, PaginatedResponse } from '../../../app/types';

function readStringParam(value: unknown): string | undefined {
  if (typeof value === 'string' && value.trim().length > 0) {
    return value.trim();
  }
  return undefined;
}

function readNumberParam(value: unknown): number | undefined {
  if (typeof value === 'string' && value.trim().length > 0) {
    const parsed = Number(value);
    return Number.isFinite(parsed) ? parsed : undefined;
  }
  return undefined;
}

function readBooleanParam(value: unknown): boolean | undefined {
  if (value === 'true' || value === '1') return true;
  if (value === 'false' || value === '0') return false;
  return undefined;
}

export function parseProductQuery(
  query: Record<string, unknown>,
  forcedCategory?: string,
  forcedBrand?: string,
): ProductFilterParams {
  const sortRaw = readStringParam(query.sort);
  const validSorts = ['featured', 'newest', 'price_asc', 'price_desc', 'rating'] as const;
  const sort = validSorts.includes(sortRaw as (typeof validSorts)[number])
    ? (sortRaw as ProductFilterParams['sort'])
    : 'featured';

  const genderRaw = readStringParam(query.gender);
  const validGenders = ['woman', 'man', 'kids', 'home', 'unisex'] as const;
  const gender = validGenders.includes(genderRaw as (typeof validGenders)[number])
    ? (genderRaw as ProductFilterParams['gender'])
    : undefined;

  return {
    category: forcedCategory ?? readStringParam(query.category),
    brand: forcedBrand ?? readStringParam(query.brand),
    gender,
    search: readStringParam(query.q) ?? readStringParam(query.search),
    minPrice: readNumberParam(query.minPrice),
    maxPrice: readNumberParam(query.maxPrice),
    size: readStringParam(query.size),
    color: readStringParam(query.color),
    isNew: readBooleanParam(query.isNew),
    onSale: readBooleanParam(query.onSale),
    sort,
    page: Math.max(1, Math.floor(readNumberParam(query.page) ?? 1)),
    limit: Math.min(48, Math.max(1, Math.floor(readNumberParam(query.limit) ?? 12))),
  };
}

export function filterAndPaginateProducts(
  products: Product[],
  params: ProductFilterParams,
): PaginatedResponse<Product> {
  let result = products.slice();

  if (params.category) {
    const cat = params.category.toLowerCase();
    result = result.filter((p) => p.categorySlug.toLowerCase() === cat);
  }

  if (params.brand) {
    const brand = params.brand.toLowerCase();
    result = result.filter((p) => p.brandSlug.toLowerCase() === brand);
  }

  if (params.gender) {
    result = result.filter((p) => p.gender === params.gender);
  }

  if (params.search) {
    const needle = params.search.toLowerCase();
    result = result.filter(
      (p) =>
        p.title.toLowerCase().includes(needle) ||
        p.subtitle.toLowerCase().includes(needle) ||
        p.description.toLowerCase().includes(needle) ||
        p.categoryName.toLowerCase().includes(needle) ||
        p.brandName.toLowerCase().includes(needle) ||
        p.referenceCode.toLowerCase().includes(needle) ||
        p.tags.some((t) => t.toLowerCase().includes(needle)),
    );
  }

  if (params.minPrice !== undefined) {
    result = result.filter((p) => p.price >= params.minPrice!);
  }

  if (params.maxPrice !== undefined) {
    result = result.filter((p) => p.price <= params.maxPrice!);
  }

  if (params.size) {
    const sz = params.size.toUpperCase();
    result = result.filter((p) => p.sizes.includes(sz as Product['sizes'][number]));
  }

  if (params.color) {
    const col = params.color.toLowerCase();
    result = result.filter((p) =>
      p.colors.some((c) => c.name.toLowerCase().includes(col)),
    );
  }

  if (params.isNew) {
    result = result.filter((p) => p.isNew);
  }

  if (params.onSale) {
    result = result.filter((p) => Boolean(p.originalPrice && p.originalPrice > p.price));
  }

  switch (params.sort) {
    case 'price_asc':
      result.sort((a, b) => a.price - b.price);
      break;
    case 'price_desc':
      result.sort((a, b) => b.price - a.price);
      break;
    case 'newest':
      result.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
      break;
    case 'rating':
      result.sort((a, b) => b.rating - a.rating);
      break;
    case 'featured':
    default:
      result.sort((a, b) => Number(b.isFeatured) - Number(a.isFeatured));
      break;
  }

  const page = params.page ?? 1;
  const limit = params.limit ?? 12;
  const total = result.length;
  const totalPages = Math.max(1, Math.ceil(total / limit));
  const safePage = Math.min(page, totalPages);
  const offset = (safePage - 1) * limit;
  const items = result.slice(offset, offset + limit);

  return {
    success: true,
    data: items,
    meta: {
      page: safePage,
      limit,
      total,
      totalPages,
      hasNext: safePage < totalPages,
      hasPrev: safePage > 1,
    },
    timestamp: new Date().toISOString(),
  };
}
