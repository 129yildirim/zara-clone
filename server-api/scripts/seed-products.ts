import { writeFileSync } from 'node:fs';
import { join } from 'node:path';

const palettes = [
  { key: 'black', name: 'Siyah', hex: '#141414' },
  { key: 'ecru', name: 'Ekru', hex: '#e4dfd3' },
  { key: 'espresso', name: 'Espresso Kahve', hex: '#473328' },
  { key: 'slate', name: 'Antrasit Gri', hex: '#4c5866' },
  { key: 'camel', name: 'Deve Tüyü', hex: '#b69066' },
] as const;

interface CategoryTemplate {
  slug: string;
  name: string;
  gender: 'woman' | 'man' | 'kids' | 'unisex';
  silhouette: string;
  count: number;
  sizes: string[];
  basePrice: number;
  titles: string[];
  composition: string;
}

const templates: CategoryTemplate[] = [
  {
    slug: 'woman-coats',
    name: 'Kadın Kaban & Trençkot',
    gender: 'woman',
    silhouette: 'coat',
    count: 12,
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    basePrice: 4490,
    titles: [
      'Çift Yüzlü Yün Karışımlı Kaban',
      'Oversize Kruvaze Trençkot',
      'Kuşaklı Kaşmir Dokulu Manto',
      'Dik Yaka Minimalist Kaban',
      'Su İtici Gabardin Uzun Trençkot',
      'Maskülen Kesim Yün Pardösü',
      'Kapüşonlu Teknik Şişme Kaban',
      'Balıksırtı Dokulu Uzun Kaban',
      'Düşük Omuzlu Kısa Kaban',
      'Kruvaze Kemerli Kaşe Manto',
      'Reglan Kollu A-Form Trençkot',
      'Düğmesiz Akışkan Yün Kaban',
    ],
    composition: '%75 Yün, %25 Poliamid · Astar %100 Viskon',
  },
  {
    slug: 'woman-dresses',
    name: 'Kadın Elbise & Tulum',
    gender: 'woman',
    silhouette: 'dress',
    count: 10,
    sizes: ['XS', 'S', 'M', 'L'],
    basePrice: 2390,
    titles: [
      'Saten Biyeli Midi Slip Elbise',
      'Drapeli Asimetrik Gece Elbisesi',
      'Fitilli Triko Uzun Elbise',
      'Kemerli Poplin Gömlek Elbise',
      'Sırt Dekolteli İpek Karışımlı Elbise',
      'Pileli Midi Krep Elbise',
      'Kolsuz Mimari Kesim Tulum',
      'Büzgülü Uzun Kollu Elbise',
      'Keten Karışımlı Halter Elbise',
      'Kruvaze Yaka Saten Elbise',
    ],
    composition: '%62 Viskon, %38 Asetat',
  },
  {
    slug: 'woman-blazers',
    name: 'Kadın Blazer & Takım',
    gender: 'woman',
    silhouette: 'blazer',
    count: 9,
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    basePrice: 3190,
    titles: [
      'Keskin Omuzlu Oversize Blazer',
      'Kruvaze Yün Karışımlı Ceket',
      'Tek Düğmeli Fitted Blazer',
      'Saten Klapa Smokini Ceket',
      'Keten Dokulu Yazlık Blazer',
      'Kısa Kesim Cropped Blazer',
      'Uzun Kolsuz Terzi Yelek',
      'Çizgili Yün Takım Ceketi',
      'Düğmesiz Minimalist Stüdyo Ceket',
    ],
    composition: '%54 Polyester, %44 Yün, %2 Elastan',
  },
  {
    slug: 'woman-knitwear',
    name: 'Kadın Triko & Kazak',
    gender: 'woman',
    silhouette: 'knit',
    count: 9,
    sizes: ['XS', 'S', 'M', 'L'],
    basePrice: 1790,
    titles: [
      'Balıkçı Yaka Kaşmir Karışım Kazak',
      'İnce Ribana Düğmeli Hırka',
      'V Yaka Oversize Yün Kazak',
      'Polo Yaka İnce Triko Üst',
      'Örgü Dokulu Kısa Hırka',
      'Kayık Yaka Yumuşak Dokulu Kazak',
      'Alpaka Karışımlı Kalın Triko',
      'Fermuarlı Yüksek Yaka Kazak',
      'Kısa Kollu Kaşmir Triko Süveter',
    ],
    composition: '%70 Merinos Yünü, %30 Kaşmir',
  },
  {
    slug: 'woman-trousers',
    name: 'Kadın Pantolon & Jean',
    gender: 'woman',
    silhouette: 'trouser',
    count: 9,
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    basePrice: 1890,
    titles: [
      'Yüksek Bel Çift Pileli Pantolon',
      'Wide-Leg Akışkan Kumaş Pantolon',
      'Straight Fit Vintage Jean',
      'Keten Karışımlı Palazzo Pantolon',
      'Bilek Boy Cigarette Pantolon',
      'Düşük Bel Baggy Denim',
      'Kemerli Yün Takım Pantolonu',
      'Flare Kesim Yırtmaçlı Jean',
      'Lastik Belli Minimalist Pantolon',
    ],
    composition: '%98 Organik Pamuk, %2 Elastan',
  },
  {
    slug: 'man-outerwear',
    name: 'Erkek Dış Giyim',
    gender: 'man',
    silhouette: 'coat',
    count: 9,
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    basePrice: 4290,
    titles: [
      'Relaxed Kesim Yün Pardösü',
      'Teknik Su Geçirmez Parka',
      'Minimalist Deri Bomber Ceket',
      'Kapitone Hafif Şişme Mont',
      'Klasik Kruvaze Erkek Trençkot',
      'Ağır Gabardin Kısa Ceket',
      'Çift Yüzlü Kaşe Kısa Kaban',
      'Rüzgar Geçirmez Stüdyo Anorak',
      'Süet Dokulu Harrington Ceket',
    ],
    composition: '%80 Yün, %20 Poliamid',
  },
  {
    slug: 'man-shirts',
    name: 'Erkek Gömlek & Overshirt',
    gender: 'man',
    silhouette: 'shirt',
    count: 9,
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    basePrice: 1590,
    titles: [
      'Ağır Poplin Relaxed Gömlek',
      'Çift Cepli Gabardin Overshirt',
      'Yıkanmış Avrupa Keteni Gömlek',
      'Gizli Patlı Minimalist Gömlek',
      'Yün Karışımlı Oduncu Overshirt',
      'Hakim Yaka Oxford Gömlek',
      'Kısa Kollu Kutu Kesim Gömlek',
      'Çizgili İtalyan Poplin Gömlek',
      'Fermuarlı Teknik Overshirt',
    ],
    composition: '%100 Organik Pamuk',
  },
  {
    slug: 'man-trousers',
    name: 'Erkek Pantolon & Denim',
    gender: 'man',
    silhouette: 'trouser',
    count: 9,
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    basePrice: 1990,
    titles: [
      'Pileli Wide-Fit Kumaş Pantolon',
      'Selvedge Straight Denim Jean',
      'Relaxed Fit Pamuklu Chino',
      'Kargo Cepli SRPLS Pantolon',
      'Dar Paça Yün Takım Pantolonu',
      'Bağcıklı Rahat Keten Pantolon',
      'Carpenter Kalın Kanvas Pantolon',
      'Bilek Boy Cropped Pantolon',
      'Yıkanmış Siyah Loose Jean',
    ],
    composition: '%65 Pamuk, %35 Keten',
  },
  {
    slug: 'man-knitwear',
    name: 'Erkek Triko & Sweatshirt',
    gender: 'man',
    silhouette: 'knit',
    count: 8,
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    basePrice: 1690,
    titles: [
      'Merinos Yünü Bisiklet Yaka Kazak',
      'Yarım Fermuarlı Ribana Triko',
      '450gsm Heavyweight Hoodie',
      'Örgü Dokulu Triko Polo',
      'Oversize Boğazlı Yün Kazak',
      'Minimalist Crewneck Sweatshirt',
      'V Yaka İnce Merinos Hırka',
      'Dokulu Pamuklu Sezon Kazak',
    ],
    composition: '%100 Ekstra İnce Merinos Yünü',
  },
  {
    slug: 'shoes',
    name: 'Ayakkabı & Bot',
    gender: 'unisex',
    silhouette: 'shoe',
    count: 8,
    sizes: ['36', '37', '38', '39', '40', '41', '42', '43', '44'],
    basePrice: 3490,
    titles: [
      'Hakiki Deri Chelsea Bot',
      'Kalın Tabanlı Minimalist Loafer',
      'Sivri Burun Deri Stiletto Bot',
      'Kare Burunlu Deri Makosen',
      'Monokrom Deri Stüdyo Sneaker',
      'Yüksek Konçlu Binici Çizmesi',
      'Arkası Açık Deri Slingback',
      'Vibram Tabanlı Bağcıklı Deri Bot',
    ],
    composition: '%100 Dana Derisi · Termoplastik Kauçuk Taban',
  },
  {
    slug: 'bags-accessories',
    name: 'Çanta & Aksesuar',
    gender: 'unisex',
    silhouette: 'bag',
    count: 8,
    sizes: ['STD'],
    basePrice: 2190,
    titles: [
      'Geometrik Deri Omuz Çantası',
      'Büyük Boy Yumuşak Tote Çanta',
      'Minimalist Tokalı Deri Kemer',
      'Saf Kaşmir Püsküllü Atkı',
      'Çapraz Askılı Crossbody Çanta',
      'Asetat Çerçeveli Güneş Gözlüğü',
      'Deri Kartlık ve Cüzdan Seti',
      'Zincir Detaylı Akşam Clutch',
    ],
    composition: '%100 Doğal Tabaklanmış Deri',
  },
  {
    slug: 'kids-editorial',
    name: 'Çocuk Editöryal',
    gender: 'kids',
    silhouette: 'kids',
    count: 8,
    sizes: ['XS', 'S', 'M', 'L'],
    basePrice: 1190,
    titles: [
      'Organik Pamuklu Kapüşonlu Set',
      'Çocuk Yün Karışımlı Kısa Kaban',
      'Ribana Dokulu Çocuk Triko Kazak',
      'Yumuşak Kanvas Çocuk Pantolon',
      'Keten Karışımlı Çocuk Gömlek',
      'Su İtici Çocuk Mevsimlik Parka',
      'Düğmeli Çocuk Hırka Takımı',
      'Minimalist Çocuk Denim Salopet',
    ],
    composition: '%100 Sertifikalı Organik Pamuk',
  },
];

const brands = [
  { slug: 'zare-studio', name: 'ZARÉ STUDIO' },
  { slug: 'atelier-noir', name: 'ATELIER NOIR' },
  { slug: 'srpls-edit', name: 'SRPLS EDIT' },
  { slug: 'linen-archive', name: 'LINEN ARCHIVE' },
  { slug: 'monolith-tailoring', name: 'MONOLITH TAILORING' },
  { slug: 'urban-minimal', name: 'URBAN MINIMAL' },
  { slug: 'leather-craft', name: 'LEATHER CRAFT' },
  { slug: 'essentials-lab', name: 'ESSENTIALS LAB' },
];

function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/ğ/g, 'g')
    .replace(/ü/g, 'u')
    .replace(/ş/g, 's')
    .replace(/ı/g, 'i')
    .replace(/ö/g, 'o')
    .replace(/ç/g, 'c')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

const products = [];
let globalIndex = 1;

for (const cat of templates) {
  for (let i = 0; i < cat.count; i += 1) {
    const num = String(globalIndex).padStart(3, '0');
    const id = `prod-${num}`;
    const title = cat.titles[i] ?? `${cat.name} Model ${i + 1}`;
    const brand = brands[(globalIndex - 1) % brands.length]!;
    const p1 = palettes[(globalIndex + i) % palettes.length]!;
    const p2 = palettes[(globalIndex + i + 1) % palettes.length]!;
    const p3 = palettes[(globalIndex + i + 2) % palettes.length]!;
    const selectedPalettes = [p1, p2, p3];

    const hasDiscount = globalIndex % 4 === 0;
    const price = cat.basePrice + ((i * 250) % 1500);
    const originalPrice = hasDiscount ? Math.round((price * 1.25) / 10) * 10 : undefined;
    const discountPercentage = originalPrice
      ? Math.round(((originalPrice - price) / originalPrice) * 100)
      : undefined;

    const colors = selectedPalettes.map((p) => ({
      name: p.name,
      hex: p.hex,
      image: `/images/products/${cat.silhouette}-${p.key}.svg`,
    }));

    const variants = [];
    for (const color of colors) {
      for (const size of cat.sizes) {
        variants.push({
          sku: `ZRE-${num}-${color.name.slice(0, 2).toUpperCase()}-${size}`,
          colorName: color.name,
          colorHex: color.hex,
          size,
          stock: ((globalIndex + size.length) % 7 === 0) ? 0 : 4 + ((globalIndex * 3 + size.length) % 18),
        });
      }
    }

    const day = String(1 + (globalIndex % 28)).padStart(2, '0');
    products.push({
      id,
      slug: `${slugify(title)}-${num}`,
      referenceCode: `REF. ${2100 + globalIndex}/${100 + (globalIndex % 90)}`,
      title,
      subtitle: `${brand.name} · ${cat.name}`,
      description: `${title}, ${brand.name} koleksiyonunun yalın çizgileriyle hazırlanmıştır. Dengeli kesimi, nefes alabilen dokusu ve zamansız oranlarıyla hem gündüz hem akşam kombinlerinde zahmetsiz bir silüet sunar.`,
      composition: cat.composition,
      careInstructions: [
        '30°C hassas yıkama veya kuru temizleme önerilir',
        'Ağartıcı kullanılmaz',
        'Düşük ısıda buharlı ütüleme yapınız',
      ],
      price,
      ...(originalPrice ? { originalPrice, discountPercentage } : {}),
      currency: 'TRY',
      categorySlug: cat.slug,
      categoryName: cat.name,
      brandSlug: brand.slug,
      brandName: brand.name,
      gender: cat.gender,
      images: colors.map((c) => c.image),
      colors,
      sizes: cat.sizes,
      variants,
      tags: [
        cat.gender,
        brand.slug,
        hasDiscount ? 'indirim' : 'yeni-sezon',
        p1.key,
      ],
      isNew: globalIndex % 3 === 1,
      isFeatured: globalIndex % 5 === 1,
      isBestseller: globalIndex % 6 === 2,
      rating: Number((4.1 + ((globalIndex % 9) * 0.1)).toFixed(1)),
      reviewCount: 4 + ((globalIndex * 3) % 42),
      createdAt: `2026-11-${day}T10:00:00Z`,
    });

    globalIndex += 1;
  }
}

writeFileSync(
  join(process.cwd(), 'server-api', 'data', 'products.json'),
  JSON.stringify(products, null, 2),
  'utf8',
);

console.log(`Generated ${products.length} products in server-api/data/products.json`);
