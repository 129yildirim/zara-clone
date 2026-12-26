import express, { type NextFunction, type Request, type Response } from 'express';
import cors from 'cors';
import { catalogData } from './dataStore';
import { productsRouter } from './routes/products';
import {
  bannersRouter,
  brandsRouter,
  campaignsRouter,
  categoriesRouter,
} from './routes/catalog';
import { searchRouter } from './routes/search';
import { sendError, sendSuccess } from './utils/responses';

const app = express();
const PORT = Number(process.env.API_PORT ?? 3001);

app.use(
  cors({
    origin: ['http://localhost:3000', 'http://127.0.0.1:3000'],
    methods: ['GET', 'POST', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
  }),
);
app.use(express.json());

app.get('/api/health', async (_req: Request, res: Response) => {
  const [products, categories, brands] = await Promise.all([
    catalogData.getProducts(),
    catalogData.getCategories(),
    catalogData.getBrands(),
  ]);
  sendSuccess(res, {
    status: 'ok',
    service: 'zare-catalog-api',
    catalogSource: catalogData.source,
    counts: {
      products: products.length,
      categories: categories.length,
      brands: brands.length,
    },
  });
});

app.use('/api/products', productsRouter);
app.use('/api/categories', categoriesRouter);
app.use('/api/brands', brandsRouter);
app.use('/api/campaigns', campaignsRouter);
app.use('/api/banners', bannersRouter);
app.use('/api/search', searchRouter);

app.use((_req: Request, res: Response) => {
  sendError(res, 404, 'İstenen API uç noktası bulunamadı.');
});

app.use((err: Error, _req: Request, res: Response, _next: NextFunction) => {
  console.error('[server-api] Unhandled error:', err.message);
  sendError(res, 500, 'Sunucu tarafında beklenmeyen bir hata oluştu.');
});

app.listen(PORT, () => {
  console.log(`ZARÉ Express API running at http://localhost:${PORT}/api`);
});
