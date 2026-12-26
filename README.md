# ZARÉ — Zara E-Ticaret Ön Yüz Klonu (`zara-clone`)

Web Programlama Dersi Dönem Projesi kapsamında **Nuxt 4 (Vue 3 Composition API + TypeScript strict)**, **Pinia**, **Atomic Design**, **Express JSON API** ve **Firebase (Auth + Firestore)** kullanılarak geliştirilmiş minimalist yüksek moda e-ticaret ön yüz klonudur.

## Kurulum ve Çalıştırma

```bash
# 1. Bağımlılıkları yükleyin
npm install

# 2. Ortam değişkenlerini hazırlayın (.env.example şablonundan)
cp .env.example .env

# 3. Birinci terminalde yerel Express API sunucusunu başlatın (Port 3001)
npm run api

# 4. İkinci terminalde Nuxt geliştirme sunucusunu başlatın (Port 3000)
npm run dev
```

Ana sayfa ve katalog rotaları ürün, kategori ve banner verisini `http://localhost:3001/api` üzerinden alır. API terminalinde `ZARÉ Express API running` mesajı görünmeden Nuxt sayfası açılırsa katalog yüklemesi başarısız olur.

### Firebase Firestore Katalog Verisi

Express API, `FIREBASE_SERVICE_ACCOUNT_PATH` ayarlıysa katalog koleksiyonlarını Firestore'dan okur. Bu ayar yoksa geliştirme için `server-api/data/*.json` dosyalarına döner. Firebase Console'dan bir service account anahtarı indirip proje dışı veya Git tarafından yok sayılan `secrets/firebase-service-account.json` konumuna koyun ve `.env` içine `FIREBASE_SERVICE_ACCOUNT_PATH=./secrets/firebase-service-account.json` ekleyin. Service account dosyasını Git'e eklemeyin.

Ana sayfa, kategori ve ürün kataloglarında Pexels lisansı altında ücretsiz kullanılabilen moda fotoğrafları yer alır. Görseller `public/images/editorial/` altında yerel dosyalardır; kaynak fotoğrafçı ve bağlantı listesi [credits.md](public/images/editorial/credits.md) dosyasındadır. Bu görseller Zara'dan alınmamıştır. Lisans bilgisi: [Pexels lisansı](https://www.pexels.com/license/).

Yerel örnek katalog verisini Firestore'a yüklemek için bir kez çalıştırın:

```bash
npm run seed:firestore
```

Komut `products`, `categories`, `brands`, `campaigns` ve `banners` koleksiyonlarına JSON dosyalarındaki kayıtları belge kimlikleriyle yazar. Ayrıca `demo@zare.studio` test hesabını, örnek sepet/favori/adres/sipariş kayıtlarını ve yorumları oluşturur. Demo test hesabı şifresi `Demo1234!` olarak ayarlanır. Aynı kimlikli belgeleri günceller. Sonra `npm run api` sunucusunu yeniden başlatın. `http://localhost:3001/api/health` adresindeki JSON yanıtın `data.catalogSource` alanı `firebase` ise API Firestore'dan, `local-json` ise yerel JSON dosyalarından okuyor. `localhost:3000` Nuxt arayüzüdür; bu API rotası orada bulunmaz ve 404 dönmesi beklenir.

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
| `/privacy`, `/privacy-policy`, `/returns`, `/terms` | `prerender: true` | Yasal bilgilendirme sayfaları (SSG) |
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
