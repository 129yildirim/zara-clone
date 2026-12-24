import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import type { Banner, Brand, Campaign, Category, Product } from '../../app/types/product';

function readJson<T>(fileName: string): T {
  const filePath = join(process.cwd(), 'server-api', 'data', fileName);
  const raw = readFileSync(filePath, 'utf8');
  return JSON.parse(raw) as T;
}

export const catalogData = {
  getProducts(): Product[] {
    return readJson<Product[]>('products.json');
  },
  getCategories(): Category[] {
    return readJson<Category[]>('categories.json');
  },
  getBrands(): Brand[] {
    return readJson<Brand[]>('brands.json');
  },
  getCampaigns(): Campaign[] {
    return readJson<Campaign[]>('campaigns.json');
  },
  getBanners(): Banner[] {
    return readJson<Banner[]>('banners.json');
  },
};
