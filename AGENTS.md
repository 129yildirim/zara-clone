# AGENTS.md — Zara E-Ticaret Ön Yüz Klonu (`zara-clone`)

Bu dosya, `zara-clone` projesi üzerinde çalışan tüm yapay zeka kodlama ajanları ve geliştiriciler için bağlayıcı mimari, kodlama, klasörleme ve kalite kurallarını tanımlar. Proje, **Web Programlama Dersi Dönem Projesi** kapsamında **Zara** e-ticaret sitesinin ön yüz (front-end) klonu olarak geliştirilmektedir.

> **Temel İlke:** Yapay zeka kodu yazabilir; ancak mimari kararların, doğrulamanın ve sonucun sorumluluğu geliştiriciye aittir. Doğrulanmamış, açıklanamayan veya kurallara aykırı kod commit edilmez.

---

## 1. Proje Kapsamı ve Hedef Site Kuralları

- **Hedef Site:** **Zara** (yüksek moda / hazır giyim e-ticaret ön yüz klonu).
- **Görsel ve İşlevsel Sadakat:** Sayfa düzeni, minimalist tipografi, geniş boşluk (whitespace) kullanımı, siyah-beyaz yüksek kontrastlı renk paleti, lookbook/editöryal ürün ızgaraları, varyant seçiciler ve responsive davranış bakımından Zara deneyimine mümkün olduğunca birebir uyulmalıdır.
- **"Tüm Pencereler" Kuralı:** Yalnızca ana sayfa değil; alışveriş, satın alma, kimlik doğrulama, hesap yönetimi, statik bilgilendirme, hata sayfaları ile birlikte **tüm modal ve çekmeceler (drawer)** eksiksiz geliştirilmelidir.
- **Simülasyon:** Gerçek ödeme, gerçek kargo veya gerçek stok entegrasyonu **yapılmaz**; bu adımlar istemci/veri katmanında gerçekçi biçimde simüle edilir.
- **Etik ve Telif Kuralları:**
  - Proje yalnızca eğitim amaçlıdır; ticari olarak yayımlanmaz.
  - Zara'nın gerçek logosu, telifli ürün fotoğrafları ve birebir metinleri kopyalanmaz. Yer tutucu görseller, lisanssız serbest görseller veya yapay zeka ile üretilmiş örnek görseller ve örnek ürün verileri kullanılır.
  - Hedef sitenin gerçek API'lerine otomatik istek atılması (**scraping**) kesinlikle **yasaktır**.

---

## 2. Zorunlu Teknoloji Yığını

Projede aşağıdaki teknolojiler zorunludur ve alternatifleriyle değiştirilemez:

| Teknoloji | Projedeki Rolü ve Kural |
| --- | --- |
| **Vue 3 + Composition API** | Tüm `.vue` bileşenleri ve sayfaları `<script setup lang="ts">` ile yazılır. **Options API yasaktır.** |
| **Nuxt** (`nuxt` ^4.7.1, Nuxt 3 dosya tabanlı mimari) | Dosya tabanlı rotalar (`pages/`), layout'lar (`layouts/`), auto-import, `routeRules` ile sayfa bazlı render modu, `runtimeConfig`. |
| **TypeScript (`strict: true`)** | `nuxt.config.ts` içinde `typescript.strict: true` etkindir. **Açık `any` kullanımı kesinlikle yasaktır.** Tüm ortak tipler merkezi `types/` klasöründe tutulur. |
| **Pinia (`@pinia/nuxt`)** | Sepet, kimlik doğrulama, favoriler, katalog ve arayüz durumu için store'lar (`stores/`). |
| **Vue Router (Nuxt üzerinden)** | Dinamik ve iç içe (nested) rotalar, route middleware'leri (`middleware/`), navigasyon korumaları. |
| **SSR / SSG / CSR** | Sayfa türüne göre `routeRules` üzerinden SSR, prerender (`nuxt generate`) ve CSR dağılımı. |
| **Express (Yerel JSON API)** | `server-api/` altında TypeScript/Express ile yazılan özel yerel API (port `3001`). Katalog verisi `server-api/data/*.json` dosyalarından okunur. **`json-server` gibi hazır mock araçlar yasaktır.** |
| **Firebase (Auth + Firestore)** | Firebase Authentication (e-posta/şifre; isteğe bağlı Google girişi) ve Cloud Firestore (kullanıcı profili, sepet, favori, adres, sipariş, yorum). İstemci tarafı eklentisi `plugins/firebase.client.ts` olarak yazılır. |
| **Atomic Design** | Bileşenler `atoms / molecules / organisms / templates (layouts) / pages` katmanlarına sıkı bağımlılık kurallarıyla ayrılır. |
| **İkonlar (`@lucide/vue`)** | İkonlar `@lucide/vue` üzerinden alınır ve doğrudan sayfalara saçılmak yerine Atom katmanında (ör. `Icon` bileşeni) sarmalanır. |

---

## 3. Klasör Yapısı

```text
zara-clone/
├── components/
│   ├── atoms/          # En küçük, bağımsız UI yapı taşları (store/API erişimi yok)
│   ├── molecules/      # Atom birleşimleri (yalnızca props/emits, store/API erişimi yok)
│   └── organisms/      # Bağımsız arayüz bölümleri (composable/store kullanabilir)
├── layouts/            # Templates (sayfa iskeletleri, yalnızca yerleşim ve slot)
├── pages/              # Rotalar (veri çekme, SEO meta ve organism birleştirme)
├── stores/             # Pinia store'ları (auth, cart, favorites, catalog, ui)
├── composables/        # Yeniden kullanılabilir Composition API mantığı (use*)
├── middleware/         # Route middleware'leri (auth, guest, cart-not-empty vb.)
├── types/              # Merkezi TypeScript arayüz ve tip tanımları
├── utils/              # Saf yardımcı fonksiyonlar (formatlama, doğrulama vb.)
├── plugins/            # İstemci eklentileri (ör. firebase.client.ts)
├── server-api/         # Özel Express sunucusu ve yerel JSON veri dosyaları
│   └── data/           # products.json, categories.json, brands.json, campaigns.json, banners.json
├── public/             # Statik varlıklar (yer tutucu görseller, favicon vb.)
├── nuxt.config.ts      # routeRules, runtimeConfig, modules, typescript.strict
├── .env.example        # Örnek ortam değişkenleri şablonu (gizli anahtar içermez)
├── AGENTS.md           # Bu kural dosyası
├── AI-LOG.md           # Yapay zeka kullanım günlüğü (en az 10 anlamlı kayıt)
└── README.md           # Kurulum, çalıştırma, render tablosu ve mimari dokümantasyon
```

> **Nuxt Dizin Notu:** Projede Nuxt `^4.7.1` kurulu olup `app/app.vue` mevcuttur. Yeni dosya eklerken Nuxt'ın `srcDir` çözümlemesiyle (`app/` veya kök dizin tutarlılığı) çakışma oluşturmayın; `nuxt.config.ts` ve `app/app.vue` ile uyumlu tek bir kaynak düzeni koruyun.

---

## 4. Atomic Design Katman Kuralları (KESİN)

Bileşenler arası bağımlılık yönü **yalnızca yukarı doğrudur**:

`Atom` ➔ `Molecule` ➔ `Organism` ➔ `Template (layouts/)` ➔ `Page (pages/)`

### Katman Sorumlulukları ve Yasaklar

1. **Atoms (`components/atoms/`)**
   - Tek sorumlu, başka hiçbir bileşene bağımlı olmayan en küçük arayüz parçasıdır.
   - **Yasaklar:**
     - Başka bir atom, molecule veya organism bileşenini içe aktaramaz.
     - Pinia store'larına (`stores/`) erişemez.
     - API çağrısı (`$fetch`, `useFetch`, `useAsyncData`) veya Firebase çağrısı yapamaz.
   - Yalnızca `defineProps` ve `defineEmits` (ve gerekirse görsel slot) ile çalışır.
   - Örnekler: `Button`, `Input`, `Badge`, `Icon`, `Rating`, `Price`, `Checkbox`, `Tag`, `Spinner`, `Select`, `Label`, `Divider`, `Skeleton`, `Image`, `Radio`.

2. **Molecules (`components/molecules/`)**
   - Birden fazla atomun anlamlı birleşimidir.
   - Yalnızca `props` ve `emits` ile çalışır.
   - **Yasaklar:**
     - Pinia store'larına doğrudan erişemez.
     - API / Firebase çağrısı yapamaz.
     - `organism` bileşenlerini içe aktaramaz.
   - Örnekler: `SearchBar`, `ProductPrice`, `QuantitySelector`, `FormField`, `Breadcrumb`, `CartItem`, `ColorSwatch`, `SizeSelector`, `Pagination`, `EmptyState`, `RatingStars`, `FilterGroup`.

3. **Organisms (`components/organisms/`)**
   - Bağımsız, işlevsel bir arayüz bölümüdür.
   - Atom ve molecule'leri bir araya getirir; **gerekirse composable (`composables/`) veya Pinia store (`stores/`) kullanabilir.**
   - Örnekler: `Header`, `Footer`, `ProductGrid`, `FilterSidebar`, `MiniCartDrawer`, `HeroCarousel`, `CheckoutSummary`, `MobileMenuDrawer`, `AuthModal`, `QuickViewModal`, `AddressFormModal`, `ReviewSection`.

4. **Templates (`layouts/`)**
   - Sayfanın iskeletidir (`default`, `auth`, `checkout`, `account`).
   - **Yasaklar:** Veri çekmez (`useFetch`/`useAsyncData`), iş mantığı yürütmez. Yalnızca genel yerleşimi, ortak organism'leri (ör. `Header`, `Footer`, `MiniCartDrawer`, `ToastContainer`) ve `<slot />` alanını sağlar.

5. **Pages (`pages/`)**
   - Bir URL rotasına karşılık gelir.
   - Sayfa düzeyinde veriyi çeker (`useAsyncData` / `useFetch`), `useSeoMeta` / `useHead` ile SEO etiketlerini tanımlar, yükleme/hata/boş durumlarını yönetir ve `organism`'leri bir araya getirir.

### İsimlendirme Kuralları

- **Bileşen dosyaları:** PascalCase (`AppButton.vue`, `ProductCard.vue`, `FilterSidebar.vue` vb.). Nuxt auto-import davranışında alt klasör önekine (`AtomsButton`, `MoleculesSearchBar`, `OrganismsHeader` veya `nuxt.config.ts` `components` ayarı) dikkat edin; proje genelinde tek ve tutarlı bir adlandırma standardı izleyin.
- **Composable'lar:** `use` önekiyle camelCase (`useAuth.ts`, `useCart.ts`, `useProducts.ts`, `useDebounce.ts`, `useFormValidation.ts`, `useToast.ts`).
- **Store'lar:** Domain adıyla camelCase (`auth.ts`, `cart.ts`, `favorites.ts`, `catalog.ts`, `ui.ts`) ve `use<Name>Store` biçiminde export (`useCartStore`).
- **Middleware'ler:** Kebab-case (`auth.ts`, `guest.ts`, `cart-not-empty.ts`).
- **Tipler:** PascalCase arayüz/tip adları, `types/` altında domain dosyaları (`product.ts`, `cart.ts`, `user.ts`, `order.ts`, `api.ts`).

---

## 5. TypeScript Kuralları (`strict: true`)

- `nuxt.config.ts` içindeki `typescript: { strict: true }` ayarı kesinlikle kaldırılmaz veya gevşetilmez.
- **Açık `any` yasaktır.** `any` yerine `unknown` + type guard, generic parametreler (`<T>`) veya `types/` içindeki arayüzler kullanılır.
- `@ts-ignore` ve `@ts-expect-error` ile hata bastırma yasaktır.
- Tüm bileşen prop'ları ve emit'leri tip güvenli tanımlanır (`defineProps<{ ... }>()` / `withDefaults`, `defineEmits<{ ... }>()`).
- Express API yanıtları, Pinia store state/getter/action'ları, composable dönüş değerleri ve Firestore doküman modelleri eksiksiz tiplenmelidir.
- **Asgari Tip/Arayüz Sayısı (≥ 12):** `Product`, `ProductVariant`, `Category`, `Brand`, `Campaign`, `Banner`, `CartItem`, `Order`, `User`, `Address`, `Review`, `ApiResponse<T>`, `PaginatedResponse<T>`, `ProductFilterParams` vb.

---

## 6. Asgari Sayısal Gereksinimler (Alt Sınırlar)

Her kalem zorunlu alt sınırdır; eksik bırakılan kalemler tam puan alınmasını engeller:

| Gereksinim | Asgari | Beklenen Kapsam / Örnekler |
| --- | --- | --- |
| **Sayfa (`pages/`)** | **15** | Her biri ayrı `.vue` dosyası (dinamik `[id].vue`, `[slug].vue` dahil) |
| **Template / Layout (`layouts/`)** | **4** | `default`, `auth`, `checkout`, `account` |
| **Atom bileşeni** | **15** | Button, Input, Badge, Icon, Rating, Price, Checkbox, Tag, Spinner, Select, Label, Divider, Skeleton, Image, Radio |
| **Molecule bileşeni** | **12** | SearchBar, ProductPrice, QuantitySelector, FormField, Breadcrumb, CartItem, ColorSwatch, SizeSelector, Pagination, EmptyState, RatingStars, FilterGroup |
| **Organism bileşeni** | **8** | Header, Footer, ProductGrid, FilterSidebar, MiniCartDrawer, HeroCarousel, CheckoutSummary, MobileMenuDrawer, AuthModal, QuickViewModal |
| **Pinia store (`stores/`)** | **5** | `auth`, `cart`, `favorites`, `catalog`, `ui` (modal/drawer/toast) |
| **Composable (`composables/`)** | **6** | `useAuth`, `useCart`, `useProducts`, `useDebounce`, `useFormValidation`, `useToast` |
| **Route middleware (`middleware/`)** | **3** | `auth`, `guest`, `cart-not-empty` |
| **Dinamik / iç içe rota** | **4** | `/product/[id]`, `/category/[slug]`, `/brand/[slug]` (veya `/collection/[slug]`), `/account/...` nested sayfalar + `/account/orders/[id]` |
| **Express endpoint (`server-api/`)** | **12** | Ürün listesi/detay/benzer, kategori, marka/koleksiyon, kampanya, banner, arama, öneri vb. (en az **2 uç** filtre/sıralama/sayfalama desteklemeli) |
| **Firebase koleksiyonu** | **4** | `users`, `carts`, `orders`, `favorites`, `addresses`, `reviews` |
| **Render modu dağılımı** | **SSR 6 · SSG 4 · CSR 2** | `nuxt.config.ts` `routeRules` ile tanımlı |
| **TypeScript tip/arayüz** | **12** | `types/` altında merkezi tanımlar |
| **Responsive kırılım** | **3** | Mobil, tablet, masaüstü görünümleri |
| **Form doğrulaması** | **4 form** | Giriş, kayıt, adres, ödeme formlarında istemci taraflı doğrulama ve hata mesajları |
| **Git commit geçmişi** | **50** | Düzenli, küçük ve anlamlı commit mesajları |

---

## 7. Zorunlu Sayfa, Pencere ve Render Stratejisi (SSR / SSG / CSR)

Tüm sayfaların render modu `nuxt.config.ts` içindeki `routeRules` bölümünde açıkça tanımlanmalıdır. Dağılım ve Zara klonu için zorunlu çekirdek sayfa/pencere haritası:

### A. SSR Sayfaları (`ssr: true` — En az 6 rota)
*Gerekçe: SEO, Open Graph paylaşımı ve ilk yükleme hızı; sık güncellenen katalog verisi.*
- Ana sayfa (`/`)
- Kategori listeleme (`/category/[slug]` — filtre, sıralama, sayfalama)
- Ürün detay (`/product/[id]` — galeri, renk/beden varyantı, yorumlar, benzer ürünler)
- Arama sonuçları (`/search`)
- Marka / Koleksiyon / Mağaza sayfası (`/brand/[slug]` veya `/collection/[slug]`)
- Kampanya / İndirim sayfası (`/campaigns` veya `/sale`)

### B. SSG / Statik HTML Sayfaları (`prerender: true` — En az 4 rota)
*Gerekçe: İçerik nadiren değişir; `nuxt generate` ile build sırasında statik HTML üretilir.*
- Hakkımızda (`/about`)
- SSS / Yardım (`/faq`)
- İletişim (`/contact`)
- Gizlilik Politikası (`/privacy-policy`)
- İade ve Değişim Koşulları (`/returns`)
- Kullanım Koşulları (`/terms`)

### C. CSR Sayfaları (`ssr: false` — En az 2 rota)
*Gerekçe: Kullanıcıya özel ve oturum gerektiren akışlar; SEO gerekmez.*
- Sepet (`/cart`)
- Ödeme adımları (`/checkout` — adres ➔ kargo ➔ ödeme çok adımlı; + Sipariş onayı `/checkout/success`)
- Hesap sayfaları (`/account/**` — Profilim `/account`, Siparişlerim `/account/orders` + `/account/orders/[id]`, Adreslerim `/account/addresses`, Favorilerim `/account/favorites`, Yorumlarım `/account/reviews`)
- Kimlik sayfaları (`/login`, `/register`, `/forgot-password`)

### D. Sistem Sayfaları ve Zorunlu Modal / Çekmeceler
- **Sistem:** Genel hata sayfası (`error.vue`) ve 404 durumu.
- **Modal / Çekmece / Overlay'ler:**
  - Mini sepet çekmecesi (`MiniCartDrawer`)
  - Mobil menü (`MobileMenuDrawer` — Zara tarzı kategori gezintisi)
  - Filtre paneli (`FilterSidebar` / mobil filtre çekmecesi)
  - Adres ekle/düzenle penceresi (`AddressModal`)
  - Giriş modalı (`AuthModal`)
  - Hızlı ürün önizleme (`QuickViewModal`)
  - Bildirim / Toast (`ToastContainer`)

### E. Sayfa Kalite Kuralları
- Herkese açık tüm sayfalarda `useSeoMeta` / `useHead` ile `title`, `description` ve Open Graph (`og:title`, `og:description`, `og:image`) etiketleri tanımlanır.
- SSR sayfalarında **hidrasyon (hydration) uyuşmazlığı hatası** bulunmamalı ve tarayıcı konsolu temiz olmalıdır. (SSR sırasında `window`, `document`, `localStorage` doğrudan kullanılmaz; `onMounted`, `import.meta.client`, `<ClientOnly>` veya `.client.ts` eklentisi tercih edilir.)
- Veri çeken tüm sayfalarda **yükleme (skeleton/spinner)**, **hata (retry destekli)** ve **boş durum (empty state)** ekranları bulunmalıdır.
- `npm run build` (`nuxt build`) ve `npm run generate` (`nuxt generate`) komutları hatasız tamamlanmalıdır.

---

## 8. Veri Katmanı Kuralları

### Express + Yerel JSON API (`server-api/`)
- Öğrenci tarafından yazılan özel Express sunucusu (ör. `http://localhost:3001`, `package.json`'da `npm run api` komutu ile ayağa kalkar).
- **Örnek Veri Alt Sınırı:** En az **100 ürün**, **10 kategori**, **8 marka/seri** (ör. Zara temasına uygun alt koleksiyon/markalar).
- **Endpoint Alt Sınırı (≥ 12):**
  1. `GET /api/health`
  2. `GET /api/products` (filtreleme: kategori, marka, fiyat min/max, beden, renk; sıralama; sayfalama)
  3. `GET /api/products/:id`
  4. `GET /api/products/:id/related`
  5. `GET /api/categories`
  6. `GET /api/categories/:slug`
  7. `GET /api/categories/:slug/products` (filtre/sıralama/sayfalama)
  8. `GET /api/brands`
  9. `GET /api/brands/:slug`
  10. `GET /api/campaigns`
  11. `GET /api/campaigns/:slug`
  12. `GET /api/banners`
  13. `GET /api/search` (tam metin arama + filtre/sıralama/sayfalama)
  14. `GET /api/search/suggestions` (otomatik tamamlama / öneri)
- Tüm yanıtlar tutarlı HTTP durum kodları (200, 400, 404, 500), CORS yapılandırması ve `types/` içindeki tiplerle (`ApiResponse<T>`, `PaginatedResponse<T>`) uyumlu JSON yapısında olmalıdır.

### Firebase (`plugins/firebase.client.ts`)
- **Authentication:** E-posta/şifre girişi, kayıt, şifre sıfırlama (isteğe bağlı Google girişi).
- **Cloud Firestore Koleksiyonları (≥ 4):** `users`, `carts`, `orders`, `favorites`, `addresses`, `reviews`.
- **Güvenlik Kuralları:** Firestore Security Rules dosyası tanımlanır; her kullanıcı yalnızca kendi `uid`'sine ait verileri okuyup yazabilir.
- **Örnek Veri:** En az 1 test kullanıcısı ve örnek sipariş akışı doğrulanabilir olmalıdır.

### Gizlilik ve Ortam Değişkenleri
- Tüm Firebase ve API yapılandırması `.env` ve `nuxt.config.ts` `runtimeConfig` üzerinden okunur.
- **`.env` dosyası, gerçek API anahtarları, Firebase gizli bilgileri veya kişisel veriler kesinlikle repoya commit edilmez ve yapay zeka ajanının bağlamına verilmez.**
- Proje çalıştırılabilirliği için `.env.example` her zaman güncel tutulur.

---

## 9. Yapay Zeka Ajanı Çalışma Akışı ve Yapılmaması Gerekenler

### Zorunlu Çalışma Disiplini
1. **Plan Önce, Kod Sonra:** Büyük özelliklerden önce (ör. ödeme akışı, Express API tasarımı, auth/Firestore entegrasyonu) mimari plan çıkarılır ve incelenir.
2. **Küçük ve Sık Adımlar:** Her görev küçük, bağımsız parçalara bölünür. Tek seferde devasa değişiklik ve devasa commit yapılmaz (en az 50 anlamlı commit hedefine uygun ilerlenir).
3. **Doğrulama Zorunluluğu:** Kod değişikliği sonrasında çalıştırma, TypeScript kontrolü (`nuxt prepare` / typecheck), `npm run build` ve `npm run generate` ile konsol/hidrasyon kontrolleri yapılmadan görev tamamlandı sayılmaz.
4. **AI-LOG.md Takibi:** Önemli görevlerden sonra kullanılan araç, istem özeti, çıktı değerlendirmesi ve elle yapılan düzeltmeler `AI-LOG.md` dosyasına kaydedilir (en az 10 anlamlı kayıt).
5. **Şeffaf Dokümantasyon:** Yapılan yeni sayfa, rota veya render stratejisi değişiklikleri `README.md` içindeki sayfa-render tablosuyla senkronize tutulur.

### Yapılmaması Gerekenler (Kesin Yasaklar)
- ❌ Options API (`data()`, `methods`, `computed` nesnesi) kullanmak.
- ❌ TypeScript'te `any`, `@ts-ignore` veya `@ts-expect-error` kullanmak.
- ❌ Atomic Design yönünü bozmak (Atom içinde store/API/diğer bileşen; Molecule içinde store/API/Organism; Layout içinde veri çekme).
- ❌ `json-server` veya benzeri hazır sahte API araçları kullanmak.
- ❌ Zara'nın gerçek sitesine scraping yapmak, telifli ürün fotoğraflarını veya resmi logosunu kopyalamak.
- ❌ Gizli anahtarları (`.env`, Firebase secret vb.) koda yazmak, repoya eklemek veya ajana vermek.
- ❌ SSR kodunda korumasız `window` / `document` / `localStorage` çağrısı yapıp hydration hatası üretmek.
- ❌ Uydurma (halüsinasyon) Nuxt/Pinia/Firebase API'leri veya kurulu olmayan paketler kullanmak (`package.json` her zaman kontrol edilmelidir).
- ❌ Yükleme, hata ve boş durumları atlayarak yalnızca mutlu yolu (happy path) kodlamak.
