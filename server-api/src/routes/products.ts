import { Router, type Request, type Response } from 'express';
import { catalogData } from '../dataStore';
import { filterAndPaginateProducts, parseProductQuery } from '../utils/productQuery';
import { sendError, sendSuccess } from '../utils/responses';

export const productsRouter = Router();

function getParam(value: string | string[] | undefined): string {
  if (Array.isArray(value)) return value[0] ?? '';
  return value ?? '';
}

// GET /api/products (filter, sort, pagination)
productsRouter.get('/', async (req: Request, res: Response) => {
  const query = req.query as Record<string, unknown>;
  if (
    query.minPrice !== undefined &&
    query.maxPrice !== undefined &&
    Number(query.minPrice) > Number(query.maxPrice)
  ) {
    sendError(res, 400, 'Minimum fiyat maksimum fiyattan büyük olamaz.');
    return;
  }

  const params = parseProductQuery(query);
  const paginated = filterAndPaginateProducts(await catalogData.getProducts(), params);
  res.status(200).json(paginated);
});

// GET /api/products/:id (by id or slug)
productsRouter.get('/:id', async (req: Request, res: Response) => {
  const key = getParam(req.params.id).trim();
  if (!key) {
    sendError(res, 400, 'Ürün kimliği geçersiz.');
    return;
  }

  const product = (await catalogData.getProducts())
    .find((p) => p.id === key || p.slug === key);

  if (!product) {
    sendError(res, 404, 'Ürün bulunamadı.');
    return;
  }

  sendSuccess(res, product);
});

// GET /api/products/:id/related
productsRouter.get('/:id/related', async (req: Request, res: Response) => {
  const key = getParam(req.params.id).trim();
  const products = await catalogData.getProducts();
  const target = products.find((p) => p.id === key || p.slug === key);

  if (!target) {
    sendError(res, 404, 'İlgili ürünler için ana ürün bulunamadı.');
    return;
  }

  const sameCategory = products.filter(
    (p) => p.id !== target.id && p.categorySlug === target.categorySlug,
  );
  const sameBrand = products.filter(
    (p) =>
      p.id !== target.id &&
      p.categorySlug !== target.categorySlug &&
      p.brandSlug === target.brandSlug,
  );

  const related = [...sameCategory, ...sameBrand].slice(0, 8);
  sendSuccess(res, related);
});
