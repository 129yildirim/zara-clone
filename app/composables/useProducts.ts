import type {
  ApiResponse,
  PaginatedResponse,
  Product,
  ProductFilterParams,
  SearchSuggestion,
} from '~/types';

export function useProducts() {
  const config = useRuntimeConfig();
  const apiBase = String(config.public.apiBase);

  function buildQuery(params: ProductFilterParams): Record<string, string | number | boolean> {
    const query: Record<string, string | number | boolean> = {};
    if (params.category) query.category = params.category;
    if (params.brand) query.brand = params.brand;
    if (params.gender) query.gender = params.gender;
    if (params.search) query.q = params.search;
    if (params.minPrice !== undefined) query.minPrice = params.minPrice;
    if (params.maxPrice !== undefined) query.maxPrice = params.maxPrice;
    if (params.size) query.size = params.size;
    if (params.color) query.color = params.color;
    if (params.isNew) query.isNew = true;
    if (params.onSale) query.onSale = true;
    if (params.sort) query.sort = params.sort;
    if (params.page) query.page = params.page;
    if (params.limit) query.limit = params.limit;
    return query;
  }

  async function fetchProducts(params: ProductFilterParams = {}): Promise<PaginatedResponse<Product>> {
    return await $fetch<PaginatedResponse<Product>>(`${apiBase}/products`, {
      query: buildQuery(params),
    });
  }

  async function fetchCategoryProducts(
    slug: string,
    params: ProductFilterParams = {},
  ): Promise<PaginatedResponse<Product>> {
    return await $fetch<PaginatedResponse<Product>>(`${apiBase}/categories/${slug}/products`, {
      query: buildQuery(params),
    });
  }

  async function fetchBrandProducts(
    slug: string,
    params: ProductFilterParams = {},
  ): Promise<PaginatedResponse<Product>> {
    return await $fetch<PaginatedResponse<Product>>(`${apiBase}/brands/${slug}/products`, {
      query: buildQuery(params),
    });
  }

  async function fetchProductById(id: string): Promise<Product> {
    const res = await $fetch<ApiResponse<Product>>(`${apiBase}/products/${id}`);
    return res.data;
  }

  async function fetchRelatedProducts(id: string): Promise<Product[]> {
    const res = await $fetch<ApiResponse<Product[]>>(`${apiBase}/products/${id}/related`);
    return res.data;
  }

  async function fetchSuggestions(query: string): Promise<SearchSuggestion[]> {
    if (!query.trim()) return [];
    const res = await $fetch<ApiResponse<SearchSuggestion[]>>(`${apiBase}/search/suggestions`, {
      query: { q: query },
    });
    return res.data;
  }

  return {
    apiBase,
    fetchProducts,
    fetchCategoryProducts,
    fetchBrandProducts,
    fetchProductById,
    fetchRelatedProducts,
    fetchSuggestions,
  };
}
