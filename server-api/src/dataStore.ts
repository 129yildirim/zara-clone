import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import type { Banner, Brand, Campaign, Category, Product } from '../../app/types/product';

function readJson<T>(fileName: string): T {
  const filePath = join(process.cwd(), 'server-api', 'data', fileName);
  const raw = readFileSync(filePath, 'utf8');
  return JSON.parse(raw) as T;
}

export const catalogData = {
  source: 'local-json',
  async getProducts(): Promise<Product[]> {
    return readJson<Product[]>('products.json');
  },
  async getCategories(): Promise<Category[]> {
    return readJson<Category[]>('categories.json');
  },
  async getBrands(): Promise<Brand[]> {
    return readJson<Brand[]>('brands.json');
  },
  async getCampaigns(): Promise<Campaign[]> {
    return readJson<Campaign[]>('campaigns.json');
  },
  async getBanners(): Promise<Banner[]> {
    return readJson<Banner[]>('banners.json');
  },
};
