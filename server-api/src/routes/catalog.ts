import { Router, type Request, type Response } from 'express';
import { catalogData } from '../dataStore';
import { filterAndPaginateProducts, parseProductQuery } from '../utils/productQuery';
import { sendError, sendSuccess } from '../utils/responses';

export const categoriesRouter = Router();
export const brandsRouter = Router();
export const campaignsRouter = Router();
export const bannersRouter = Router();

function getParam(value: string | string[] | undefined): string {
  if (Array.isArray(value)) return value[0] ?? '';
  return value ?? '';
}

// Categories
categoriesRouter.get('/', (_req: Request, res: Response) => {
  sendSuccess(res, catalogData.getCategories());
});

categoriesRouter.get('/:slug', (req: Request, res: Response) => {
  const slug = getParam(req.params.slug).toLowerCase();
  const category = catalogData
    .getCategories()
    .find((c) => c.slug.toLowerCase() === slug);

  if (!category) {
    sendError(res, 404, 'Kategori bulunamadı.');
    return;
  }

  sendSuccess(res, category);
});

categoriesRouter.get('/:slug/products', (req: Request, res: Response) => {
  const slug = getParam(req.params.slug).toLowerCase();
  const category = catalogData
    .getCategories()
    .find((c) => c.slug.toLowerCase() === slug);

  if (!category) {
    sendError(res, 404, 'Kategori bulunamadı.');
    return;
  }

  const params = parseProductQuery(req.query as Record<string, unknown>, category.slug);
  const paginated = filterAndPaginateProducts(catalogData.getProducts(), params);
  res.status(200).json(paginated);
});

// Brands
brandsRouter.get('/', (_req: Request, res: Response) => {
  sendSuccess(res, catalogData.getBrands());
});

brandsRouter.get('/:slug', (req: Request, res: Response) => {
  const slug = getParam(req.params.slug).toLowerCase();
  const brand = catalogData
    .getBrands()
    .find((b) => b.slug.toLowerCase() === slug);

  if (!brand) {
    sendError(res, 404, 'Marka / koleksiyon bulunamadı.');
    return;
  }

  sendSuccess(res, brand);
});

brandsRouter.get('/:slug/products', (req: Request, res: Response) => {
  const slug = getParam(req.params.slug).toLowerCase();
  const brand = catalogData
    .getBrands()
    .find((b) => b.slug.toLowerCase() === slug);

  if (!brand) {
    sendError(res, 404, 'Marka / koleksiyon bulunamadı.');
    return;
  }

  const params = parseProductQuery(req.query as Record<string, unknown>, undefined, brand.slug);
  const paginated = filterAndPaginateProducts(catalogData.getProducts(), params);
  res.status(200).json(paginated);
});

// Campaigns
campaignsRouter.get('/', (_req: Request, res: Response) => {
  sendSuccess(res, catalogData.getCampaigns());
});

campaignsRouter.get('/:slug', (req: Request, res: Response) => {
  const slug = getParam(req.params.slug).toLowerCase();
  const campaign = catalogData
    .getCampaigns()
    .find((c) => c.slug.toLowerCase() === slug);

  if (!campaign) {
    sendError(res, 404, 'Kampanya bulunamadı.');
    return;
  }

  const products = catalogData
    .getProducts()
    .filter((p) => campaign.featuredProductIds.includes(p.id));

  sendSuccess(res, { campaign, products });
});

// Banners
bannersRouter.get('/', (req: Request, res: Response) => {
  const placement = typeof req.query.placement === 'string' ? req.query.placement : undefined;
  let banners = catalogData.getBanners().slice().sort((a, b) => a.order - b.order);
  if (placement) {
    banners = banners.filter((b) => b.placement === placement);
  }
  sendSuccess(res, banners);
});
