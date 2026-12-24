# ZARÉ — Zara E-Ticaret Ön Yüz Klonu (`zara-clone`)

Web Programlama Dersi Dönem Projesi kapsamında **Nuxt 4 (Vue 3 Composition API + TypeScript strict)**, **Pinia**, **Atomic Design**, **Express JSON API** ve **Firebase (Auth + Firestore)** kullanılarak geliştirilmiş minimalist yüksek moda e-ticaret ön yüz klonudur.

## Kurulum ve Çalıştırma

```bash
# 1. Bağımlılıkları yükleyin
npm install

# 2. Ortam değişkenlerini hazırlayın (.env.example şablonundan)
cp .env.example .env

# 3. Yerel Express API sunucusunu başlatın (Port 3001)
npm run api

# 4. Nuxt geliştirme sunucusunu başlatın (Port 3000)
npm run dev
```

### Üretim ve Statik Derleme

```bash
npm run typecheck
npm run build
npm run generate
```

## Sayfa ve Render Stratejisi Tablosu (`routeRules`)

| Rota | Render Modu | Açıklama |
| --- | --- | --- |
| `/` | `ssr: true` | Ana sayfa (Hero, editöryal kategoriler, öne çıkanlar) |
| `/category/[slug]` | `ssr: true` | Kategori listeleme, filtreleme, sıralama ve sayfalama |
| `/product/[id]` | `ssr: true` | Ürün detay, varyant seçimi, yorumlar ve benzer ürünler |
| `/search` | `ssr: true` | Tam metin katalog araması ve filtreleme |
| `/brands`, `/brands/[slug]` | `ssr: true` | Marka ve kapsül koleksiyon sayfaları |
| `/campaigns`, `/campaigns/[slug]` | `ssr: true` | Kampanya ve Special Prices sayfaları |
| `/about` | `prerender: true` | Hakkımızda (SSG) |
| `/faq` | `prerender: true` | Sıkça Sorulan Sorular (SSG) |
| `/contact` | `prerender: true` | İletişim formu (SSG) |
| `/privacy`, `/returns`, `/terms` | `prerender: true` | Yasal bilgilendirme sayfaları (SSG) |
| `/cart` | `ssr: false` | Alışveriş sepeti (CSR) |
| `/checkout`, `/checkout/success` | `ssr: false` | Çok adımlı ödeme simülasyonu ve onay (CSR) |
| `/favorites` | `ssr: false` | Favori ürünler listesi (CSR) |
| `/login`, `/register`, `/forgot-password` | `ssr: false` | Kimlik doğrulama sayfaları (CSR) |
| `/account/**` | `ssr: false` | Profil, siparişler, adresler, favoriler, değerlendirmeler (CSR) |

## Express API Uç Noktaları (`http://localhost:3001/api`)

- `GET /api/health`
- `GET /api/products` (filtre: `category`, `brand`, `gender`, `q`, `minPrice`, `maxPrice`, `size`, `color`, `isNew`, `onSale`; sıralama: `sort`; sayfalama: `page`, `limit`)
- `GET /api/products/:id`
- `GET /api/products/:id/related`
- `GET /api/categories`, `GET /api/categories/:slug`, `GET /api/categories/:slug/products`
- `GET /api/brands`, `GET /api/brands/:slug`, `GET /api/brands/:slug/products`
- `GET /api/campaigns`, `GET /api/campaigns/:slug`
- `GET /api/banners`
- `GET /api/search`, `GET /api/search/suggestions`
