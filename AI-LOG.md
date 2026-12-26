# AI-LOG.md — Yapay Zeka Kullanım Günlüğü

Bu dosya, `zara-clone` projesinin geliştirme sürecinde yapay zeka ajanının kullanım adımlarını, üretilen çıktıları ve doğrulama sonuçlarını belgeler.

1. **Proje İskeleti ve Nuxt 4 Yapılandırması:** `nuxt.config.ts` içinde `typescript.strict: true`, `components` auto-import kuralları ve `routeRules` (SSR/SSG/CSR) tanımlandı.
2. **Tasarım Sistemi ve Global CSS:** `app/assets/css/main.css` dosyasında monokrom Zara editöryal renk paleti, tipografi ölçeği ve geçiş animasyonları oluşturuldu.
3. **Merkezi TypeScript Tip Sistemi:** `app/types/` altında `Product`, `Category`, `Brand`, `Campaign`, `Banner`, `CartItem`, `Order`, `UserProfile`, `Address`, `Review`, `ApiResponse<T>`, `PaginatedResponse<T>` arayüzleri `any` kullanılmadan tanımlandı.
4. **Editöryal SVG Varlık Üretimi:** Telifli görsel kullanmamak için `server-api/scripts/generate-assets.ts` ile 45 ürün silüeti, 6 banner, 12 kategori, 8 marka ve 4 kampanya SVG görseli üretildi.
5. **108 Ürünlük Katalog Veri Seti:** `server-api/scripts/seed-products.ts` ile 12 kategori ve 8 marka altında 108 ürünlük `products.json` oluşturuldu.
6. **Özel Express JSON API:** `server-api/src/` altında CORS, hata yönetimi ve 14+ endpoint içeren Express sunucusu geliştirildi ve `curl` ile doğrulandı.
7. **Firebase ve Pinia Store Katmanı:** `app/plugins/firebase.client.ts`, `firestore.rules` ve 5 Pinia store (`ui`, `catalog`, `cart`, `favorites`, `auth`) çevrimdışı/demo fallback desteğiyle yazıldı.
8. **Composable ve Middleware Katmanı:** `useProducts`, `useCart`, `useAuth`, `useToast`, `useDebounce`, `useFormValidation` composable'ları ile `auth`, `guest`, `cart-not-empty` middleware'leri eklendi.
9. **Atomic Design Bileşen Hiyerarşisi:** 15+ Atom, 12+ Molecule ve 10+ Organism bileşeni katı bağımlılık kurallarına uygun olarak geliştirildi.
10. **SSR / SSG / CSR Sayfaları ve Derleme Doğrulaması:** 25+ sayfa ve `error.vue` tamamlandı; `npm run typecheck`, `npm run build` ve `npm run generate` ile doğrulandı.
11. **Firestore Katalog Kaynağı ve Yerel API:** Express API'ye Firebase Admin tabanlı katalog okuma, JSON'dan Firestore'a `seed:firestore` aktarımı, demo Auth hesabı ve örnek kullanıcı belgeleri eklendi. `/api/health` katalog kaynağını bildiriyor. Eksik service account nedeniyle gerçek Firebase aktarımı doğrulanamadı; API JSON yedeğiyle çalışmayı sürdürüyor. API ve seed kodu strict TypeScript kontrolünden, Nuxt typecheck ve production build'den geçti.
12. **Editöryal Ana Sayfa Açılışı:** Ana sayfaya tam ekran moda fotoğrafı, üst menü/arama, sağ hızlı bağlantılar, büyük ZARÉ wordmark ve mobil uyumlu yerleşim eklendi. Fotoğraf Pexels lisanslıdır; Zara görseli veya logosu kullanılmadı.
13. **Katalog Görsel Çeşitliliği:** Pexels lisanslı 79 yeni ürün fotoğrafı projeye eklendi; mevcut varlıklarla toplam 91 farklı fotoğraf kaynak dosyası bulunuyor ve katalogda 88 farklı fotoğraf kullanılıyor. 108 ürünün 81'inde farklı liste kapak görseli var; kategori, renk varyantı ve banner verileri ürün türüne göre güncellendi. Kaynaklar `public/images/editorial/credits.md` dosyasında tutuluyor.
