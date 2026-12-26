# ZARÉ — Dönem Projesi Kısa Rapor

## Amaç ve kapsam

ZARÉ, Web Programlama dersi için geliştirilen moda e-ticaret ön yüzü prototipidir. Ürün keşfi, kategori ve arama, ürün detayları, varyant seçimi, sepet, ödeme simülasyonu, hesap ve bilgilendirme ekranlarını içerir. Gerçek ödeme veya kargo işlemi yapılmaz. Marka kimliği, metinleri ve fotoğrafları özgün tutulmuş; katalogda lisanslı editöryal fotoğraflar kullanılmıştır.

## Mimari ve teknoloji

Uygulama Nuxt, Vue 3 Composition API, TypeScript strict, Pinia ve Atomic Design ile kurulmuştur. Sayfalar `app/pages`, tekrar kullanılabilir UI `app/components/{atoms,molecules,organisms}`, durum yönetimi `app/stores` ve `app/composables` altındadır. Özel TypeScript/Express API kataloğu sunar; yapılandırma sağlandığında Firebase Authentication ve Cloud Firestore kullanıcı verileri ile katalog seed'i için kullanılır. SSR, statik üretim ve istemci render rotaları `nuxt.config.ts` içindeki `routeRules` ile ayrılmıştır.

## Veri ve doğrulama

Yerel örnek katalogda 100'den fazla ürün, 10'dan fazla kategori ve 8 marka vardır. Firestore seed'i Admin servis hesabı gerektirir; anahtar repoya eklenmez. `npm run typecheck`, `npm run build` ve `npm run generate` başarıyla tamamlanmıştır. Firebase uzak ortam doğrulaması için servis hesabı sağlandıktan sonra `npm run seed:firestore` ve `/api/health` kontrolü yapılmalıdır.

## Demo videosu akışı (3–5 dakika)

1. Ana sayfa editöryal görünümü ve kategori menüsü.
2. Kategori filtreleme/sıralama ve arama.
3. Ürün galerisinde renk/beden seçimi ve sepete ekleme; sepet çekmecesi.
4. Sepet ve ödeme simülasyonu, sipariş onay ekranı.
5. Giriş/kayıt ile hesap, sipariş, adres ve favoriler sayfaları.
6. Mobil/tablet görünümü ve `/api/health` kaynağı.
