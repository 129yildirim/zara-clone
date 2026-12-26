import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import type { Banner, Brand, Campaign, Category, Product } from '../../app/types/product';
import { firebaseCatalogDb } from './firebaseAdmin';

function readJson<T>(fileName: string): T {
  const filePath = join(process.cwd(), 'server-api', 'data', fileName);
  const raw = readFileSync(filePath, 'utf8');
  return JSON.parse(raw) as T;
}

async function readCollection<T>(collectionName: string, fileName: string): Promise<T[]> {
  if (!firebaseCatalogDb) return readJson<T[]>(fileName);

  const snapshot = await firebaseCatalogDb.collection(collectionName).get();
  return snapshot.docs.map((document) => document.data() as T);
}

export const catalogData = {
  source: firebaseCatalogDb ? 'firebase' : 'local-json',
  getProducts(): Promise<Product[]> {
    return readCollection<Product>('products', 'products.json');
  },
  getCategories(): Promise<Category[]> {
    return readCollection<Category>('categories', 'categories.json');
  },
  getBrands(): Promise<Brand[]> {
    return readCollection<Brand>('brands', 'brands.json');
  },
  getCampaigns(): Promise<Campaign[]> {
    return readCollection<Campaign>('campaigns', 'campaigns.json');
  },
  getBanners(): Promise<Banner[]> {
    return readCollection<Banner>('banners', 'banners.json');
  },
};
