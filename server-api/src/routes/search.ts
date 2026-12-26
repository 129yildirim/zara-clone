import { Router, type Request, type Response } from 'express';
import { catalogData } from '../dataStore';
import type { SearchSuggestion } from '../../../app/types/api';
import { filterAndPaginateProducts, parseProductQuery } from '../utils/productQuery';
import { sendSuccess } from '../utils/responses';

export const searchRouter = Router();

// GET /api/search
searchRouter.get('/', async (req: Request, res: Response) => {
  const params = parseProductQuery(req.query as Record<string, unknown>);
  const paginated = filterAndPaginateProducts(await catalogData.getProducts(), params);
  res.status(200).json(paginated);
});

// GET /api/search/suggestions?q=...
searchRouter.get('/suggestions', async (req: Request, res: Response) => {
  const raw = typeof req.query.q === 'string' ? req.query.q.trim().toLowerCase() : '';
  if (!raw) {
    sendSuccess(res, [] as SearchSuggestion[]);
    return;
  }

  const suggestions: SearchSuggestion[] = [];

  for (const cat of await catalogData.getCategories()) {
    if (cat.name.toLowerCase().includes(raw) || cat.slug.includes(raw)) {
      suggestions.push({
        id: cat.id,
        label: cat.name,
        type: 'category',
        slug: cat.slug,
        image: cat.image,
      });
    }
  }

  for (const brand of await catalogData.getBrands()) {
    if (brand.name.toLowerCase().includes(raw) || brand.slug.includes(raw)) {
      suggestions.push({
        id: brand.id,
        label: brand.name,
        type: 'brand',
        slug: brand.slug,
        image: brand.coverImage,
      });
    }
  }

  for (const prod of await catalogData.getProducts()) {
    if (
      prod.title.toLowerCase().includes(raw) ||
      prod.categoryName.toLowerCase().includes(raw) ||
      prod.brandName.toLowerCase().includes(raw) ||
      prod.referenceCode.toLowerCase().includes(raw)
    ) {
      suggestions.push({
        id: prod.id,
        label: prod.title,
        type: 'product',
        slug: prod.id,
        image: prod.images[0],
        price: prod.price,
      });
    }
    if (suggestions.length >= 10) break;
  }

  sendSuccess(res, suggestions.slice(0, 10));
});
