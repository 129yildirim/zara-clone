# ZARÉ — E-ticaret ön yüz projesi

Web Programlama Dersi dönem projesi. Nuxt 4, Vue 3 Composition API, TypeScript strict, Pinia ve özel Express API ile geliştirilmiş eğitim amaçlı moda mağazası arayüzüdür. Ürün/metin/görseller örnektir; Zara'nın logosu veya sitesi kullanılmaz. Ödeme ve kargo akışları simüle edilir.

## Gereksinimler

- Node.js 22 veya üzeri (Node 22 LTS önerilir)
- npm
- Firebase yalnızca kimlik doğrulama ve Firestore özelliklerini kullanmak istiyorsanız

## Hızlı başlangıç: Firebase olmadan

Bu yol yerel örnek JSON kataloğu ile uygulamayı çalıştırır. Firebase hesabı veya anahtarı gerekmez.

```bash
npm install
cp .env.example .env
npm run api
```

Express API `http://localhost:3001` üzerinde çalışırken ikinci terminalde:

```bash
npm run dev
```

Nuxt arayüzü `http://localhost:3000` adresindedir. API sağlığını `http://localhost:3001/api/health` ile kontrol edebilirsiniz. Katalog ve görseller daima projedeki `server-api/data/*.json` ile `public/images/` dosyalarından gelir; Firebase bunları saklamaz veya değiştirmez.

## Kendi Firebase projenizi bağlama (isteğe bağlı)

Firebase ayarları repoda bulunmaz. Her geliştirici kendi Firebase projesini oluşturmalı ve aşağıdaki adımları kendi makinesinde tamamlamalıdır.

1. Firebase Console'da proje oluşturun.
2. **Authentication** bölümünde Email/Password sağlayıcısını etkinleştirin.
3. **Firestore Database** oluşturun ve proje kökündeki `firestore.rules` kurallarını Firebase Console veya Firebase CLI ile uygulayın.
4. Project settings içinden bir Web App kaydedip yapılandırma değerlerini alın.
5. Firebase Admin SDK bölümünden service account JSON anahtarı oluşturun. Bu özel dosyayı `secrets/firebase-service-account.json` konumuna kaydedin. `secrets/` Git tarafından yok sayılır; dosyayı commit etmeyin veya paylaşmayın.
6. `.env` dosyasını düzenleyin:

```dotenv
NUXT_PUBLIC_API_BASE=http://localhost:3001/api
NUXT_PUBLIC_FIREBASE_API_KEY=Firebase-Web-App-api-key
NUXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
NUXT_PUBLIC_FIREBASE_PROJECT_ID=your-project-id
NUXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your-project.firebasestorage.app
NUXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your-sender-id
NUXT_PUBLIC_FIREBASE_APP_ID=your-app-id
NUXT_PUBLIC_FIREBASE_MEASUREMENT_ID=
FIREBASE_SERVICE_ACCOUNT_PATH=./secrets/firebase-service-account.json
```

`NUXT_PUBLIC_` ile başlayan Firebase Web App değerleri tarayıcıya gönderilir; bunlar Admin service account anahtarı değildir. Firebase projesinde yetkili alan adı ve Authentication/Firestore kurallarını doğru yapılandırın. Service account JSON ise sunucu tarafında kalmalı ve asla istemci koduna eklenmemelidir.

Uygulamayı çalıştırmak için API ve Nuxt sunucularını ayrı terminallerde başlatın:

```bash
npm run api
npm run dev
```

Firebase yapılandırması yoksa istemci Firebase özellikleri kapalı kalır; kullanıcıya özel veriler yerel demo davranışıyla çalışır. Firebase bağlandığında yalnızca hesap, sepet, favoriler, adresler, siparişler ve yorumlar Firebase Auth/Firestore'a gider. Katalog, kampanya ve banner verisi JSON dosyalarından okunur ve görseller `public/images/` içinden sunulur.

### Firestore örnek verisini yükleme (isteğe bağlı)

Önce Firebase yapılandırmasını ve Admin service account dosyasını ayarlayın. Sonra:

```bash
npm run seed:firestore
```

Komut demo kullanıcı/verilerini Firestore'a yazar; aynı kimlikli kullanıcıya özel kayıtları günceller. Katalog koleksiyonlarına dokunmaz. Demo giriş bilgileri `demo@zare.studio` / `Demo1234!` şeklindedir. Bu hesap yalnızca kendi test Firebase projenizde oluşturulur; üretim veya hassas veriler için kullanmayın. Seed sonrasında `npm run api` sürecini yeniden başlatın.

## Komutlar

| Komut | Açıklama |
| --- | --- |
| `npm run dev` | Nuxt geliştirme sunucusu (port 3000) |
| `npm run api` | Yerel Express JSON API (port 3001) |
| `npm run typecheck` | Nuxt/TypeScript tip kontrolü |
| `npm run build` | Node sunucusu için üretim derlemesi |
| `npm run preview` | Üretim derlemesini yerelde önizleme |
| `npm run generate` | Statik site çıktısı oluşturma |
| `npm run seed:firestore` | Örnek katalog ve demo veriyi Firebase'e yazma |

## Render stratejisi

Sayfa render kuralları `nuxt.config.ts` içinde tanımlıdır.

| Mod | Rotalar | Not |
| --- | --- | --- |
| SSR | `/`, `/category/**`, `/product/**`, `/search`, `/brands/**`, `/campaigns/**` | Katalog ve keşif sayfaları |
| SSG | `/about`, `/faq`, `/contact`, `/privacy`, `/privacy-policy`, `/returns`, `/terms` | Statik bilgilendirme sayfaları |
| CSR | `/cart`, `/checkout/**`, `/favorites`, `/login`, `/register`, `/forgot-password`, `/account/**` | Kullanıcıya bağlı akışlar |

## Başlıca sayfalar ve pencereler

- Katalog: ana sayfa, kategori, ürün detayı, arama, markalar ve kampanyalar
- Alışveriş: sepet, çok adımlı ödeme simülasyonu ve sipariş onayı, favoriler
- Hesap: profil, sipariş listesi/detayı, adresler, favoriler ve yorumlar
- Kimlik: giriş, kayıt ve şifre sıfırlama
- Bilgilendirme: hakkımızda, SSS, iletişim, gizlilik, iade ve kullanım koşulları
- Arayüz: mobil menü, mini sepet, filtre paneli, hızlı ürün görünümü, auth/adres modalları ve toast bildirimleri
- Sistem: Nuxt hata sayfası ve 404

## Mimari ve veri

Nuxt uygulama kaynakları `app/` altındadır. Atomic Design bileşenleri `app/components/atoms`, `molecules` ve `organisms` altında; sayfalar, layout'lar, store'lar, composable'lar, middleware ve ortak tipler ilgili `app/` alt dizinlerindedir. Firebase istemci kurulumu `app/plugins/firebase.client.ts` içindedir.

Express API `server-api/src/` altında proje tarafından yazılmış TypeScript uygulamasıdır. Katalog daima `server-api/data/` içindeki JSON dosyalarından okunur; ürün fotoğrafları `public/images/` içindeki statik varlıklardır. API ürün listeleme/detay/benzer ürünler, kategori, marka, kampanya, banner, arama ve öneri rotaları sağlar. Gerçek ödeme, kargo veya stok sağlayıcısı kullanılmaz.

Firestore güvenlik kuralları `firestore.rules` dosyasındadır. Kuralları kendi Firebase projenize dağıtmadan önce okuyup test edin. Admin SDK service account anahtarı güvenlik kurallarını aşabilir; bu anahtarı yalnızca güvenilir sunucu ortamında saklayın.

## Üretim kontrolleri

```bash
npm run typecheck
npm run build
npm run generate
```

`npm run generate` çıktısı `.output/public` altındadır. Statik dağıtımda Firebase istemci değerlerini build ortamında sağlamanız gerekir; Express API ayrıca barındırılmalı veya `NUXT_PUBLIC_API_BASE` erişilebilir API adresine ayarlanmalıdır. `localhost` varsayılanı yalnızca yerel geliştirme içindir.

## Güvenlik ve gizlilik

- Gerçek `.env` ve `secrets/` içeriği Git'e eklenmez; `.env.example` yalnızca yer tutucudur.
- Firebase Web API anahtarı istemci yapılandırmasının parçasıdır. Güvenliği Firebase Authentication, yetkili domainler ve Firestore Security Rules ile sağlayın.
- Firebase Admin service account JSON dosyasını, özel anahtarları, parolaları ve kişisel verileri commit etmeyin.
- Bu proje eğitim amaçlıdır; canlı ödeme, kargo veya stok entegrasyonu içermez.
- Ürün fotoğrafları Pexels kaynaklı örnek görsellerdir; kaynak ve lisans notları [public/images/editorial/credits.md](public/images/editorial/credits.md) dosyasındadır.
