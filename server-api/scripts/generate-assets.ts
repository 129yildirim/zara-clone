import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const root = process.cwd();
const publicImages = join(root, 'public', 'images');

for (const sub of ['banners', 'categories', 'brands', 'campaigns', 'products']) {
  mkdirSync(join(publicImages, sub), { recursive: true });
}

interface Palette {
  key: string;
  bg: string;
  garment: string;
  shade: string;
  accent: string;
}

const palettes: Palette[] = [
  { key: 'black', bg: '#f4f4f2', garment: '#141414', shade: '#2c2c2c', accent: '#000000' },
  { key: 'ecru', bg: '#f3f1ed', garment: '#e4dfd3', shade: '#cfc7b6', accent: '#8e8574' },
  { key: 'espresso', bg: '#f5f2ef', garment: '#473328', shade: '#312119', accent: '#755644' },
  { key: 'slate', bg: '#f1f3f5', garment: '#4c5866', shade: '#343e49', accent: '#7c8b99' },
  { key: 'camel', bg: '#f6f3ee', garment: '#b69066', shade: '#926f48', accent: '#5a432b' },
];

type SilhouetteKey =
  | 'coat'
  | 'blazer'
  | 'dress'
  | 'knit'
  | 'shirt'
  | 'trouser'
  | 'shoe'
  | 'bag'
  | 'kids';

function garmentPath(type: SilhouetteKey, p: Palette): string {
  switch (type) {
    case 'coat':
      return `
        <path d="M220 120 L270 105 L300 135 L330 105 L380 120 L435 205 L402 225 L376 175 L395 585 L205 585 L224 175 L198 225 L165 205 Z" fill="${p.garment}"/>
        <path d="M270 105 L300 230 L330 105" fill="none" stroke="${p.shade}" stroke-width="3"/>
        <line x1="300" y1="230" x2="300" y2="585" stroke="${p.shade}" stroke-width="2"/>
        <circle cx="286" cy="285" r="4" fill="${p.accent}"/>
        <circle cx="286" cy="345" r="4" fill="${p.accent}"/>
        <circle cx="286" cy="405" r="4" fill="${p.accent}"/>
      `;
    case 'blazer':
      return `
        <path d="M210 130 L268 110 L300 155 L332 110 L390 130 L445 225 L405 245 L375 190 L382 465 L218 465 L225 190 L195 245 L155 225 Z" fill="${p.garment}"/>
        <polygon points="268,110 300,155 282,250 250,180" fill="${p.shade}"/>
        <polygon points="332,110 300,155 318,250 350,180" fill="${p.shade}"/>
        <line x1="300" y1="250" x2="300" y2="465" stroke="${p.shade}" stroke-width="2"/>
        <rect x="232" y="345" width="42" height="4" fill="${p.accent}"/>
        <rect x="326" y="345" width="42" height="4" fill="${p.accent}"/>
      `;
    case 'dress':
      return `
        <path d="M250 110 L275 110 L282 165 L318 165 L325 110 L350 110 L368 245 L425 585 L175 585 L232 245 Z" fill="${p.garment}"/>
        <path d="M250 245 Q300 262 350 245" fill="none" stroke="${p.shade}" stroke-width="2.5"/>
        <path d="M235 360 L215 585 M365 360 L385 585" stroke="${p.shade}" stroke-width="1.5" opacity="0.6"/>
      `;
    case 'knit':
      return `
        <path d="M215 135 L268 115 Q300 138 332 115 L385 135 L445 265 L408 282 L372 195 L372 470 L228 470 L228 195 L192 282 L155 265 Z" fill="${p.garment}"/>
        <rect x="228" y="445" width="144" height="25" fill="${p.shade}"/>
        <path d="M266 115 Q300 148 334 115" fill="none" stroke="${p.shade}" stroke-width="8"/>
      `;
    case 'shirt':
      return `
        <path d="M215 130 L265 108 L300 130 L335 108 L385 130 L440 245 L404 260 L372 195 L372 475 L228 475 L228 195 L196 260 L160 245 Z" fill="${p.garment}"/>
        <polygon points="265,108 300,138 278,162" fill="${p.shade}"/>
        <polygon points="335,108 300,138 322,162" fill="${p.shade}"/>
        <line x1="300" y1="138" x2="300" y2="475" stroke="${p.shade}" stroke-width="2"/>
        <rect x="322" y="215" width="38" height="44" fill="${p.shade}" opacity="0.5"/>
      `;
    case 'trouser':
      return `
        <path d="M218 115 L382 115 L408 585 L322 585 L300 285 L278 585 L192 585 Z" fill="${p.garment}"/>
        <rect x="218" y="115" width="164" height="24" fill="${p.shade}"/>
        <line x1="300" y1="139" x2="300" y2="235" stroke="${p.shade}" stroke-width="2"/>
        <line x1="258" y1="150" x2="238" y2="575" stroke="${p.shade}" stroke-width="1.5" opacity="0.55"/>
        <line x1="342" y1="150" x2="362" y2="575" stroke="${p.shade}" stroke-width="1.5" opacity="0.55"/>
      `;
    case 'shoe':
      return `
        <path d="M180 220 L275 215 L300 355 L445 395 Q465 405 462 435 L165 435 L165 360 Z" fill="${p.garment}"/>
        <rect x="160" y="435" width="305" height="24" fill="${p.shade}"/>
        <rect x="160" y="435" width="85" height="36" fill="${p.accent}"/>
      `;
    case 'bag':
      return `
        <path d="M235 235 Q235 135 300 135 Q365 135 365 235" fill="none" stroke="${p.garment}" stroke-width="14"/>
        <polygon points="175,235 425,235 445,515 155,515" fill="${p.garment}"/>
        <line x1="172" y1="295" x2="428" y2="295" stroke="${p.shade}" stroke-width="3"/>
        <rect x="285" y="282" width="30" height="26" fill="${p.accent}"/>
      `;
    case 'kids':
      return `
        <path d="M230 165 L272 150 Q300 168 328 150 L370 165 L418 265 L385 280 L358 215 L358 430 L242 430 L242 215 L215 280 L182 265 Z" fill="${p.garment}"/>
        <path d="M242 430 L358 430 L370 555 L312 555 L300 475 L288 555 L230 555 Z" fill="${p.shade}"/>
      `;
  }
}

const silhouettes: SilhouetteKey[] = [
  'coat',
  'blazer',
  'dress',
  'knit',
  'shirt',
  'trouser',
  'shoe',
  'bag',
  'kids',
];

for (const sil of silhouettes) {
  for (const p of palettes) {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 760" width="600" height="760">
  <defs>
    <radialGradient id="studio" cx="50%" cy="38%" r="65%">
      <stop offset="0%" stop-color="#ffffff"/>
      <stop offset="100%" stop-color="${p.bg}"/>
    </radialGradient>
  </defs>
  <rect width="600" height="760" fill="url(#studio)"/>
  <line x1="40" y1="40" x2="560" y2="40" stroke="#e2e2e2" stroke-width="1"/>
  <line x1="40" y1="720" x2="560" y2="720" stroke="#e2e2e2" stroke-width="1"/>
  ${garmentPath(sil, p)}
  <text x="44" y="704" font-family="Helvetica, Arial, sans-serif" font-size="11" letter-spacing="3" fill="#777777">ZARÉ STUDIO · ${sil.toUpperCase()} / ${p.key.toUpperCase()}</text>
</svg>`;
    writeFileSync(join(publicImages, 'products', `${sil}-${p.key}.svg`), svg, 'utf8');
  }
}

const bannerConfigs = [
  { id: 'banner-1', title: 'AUTUMN / WINTER', subtitle: 'ARCHITECTURAL TAILORING', bg: '#111111', fg: '#ffffff', shape: '#262626' },
  { id: 'banner-2', title: 'ATELIER NOIR', subtitle: 'MONOCHROME CAPSULE', bg: '#1a1a1a', fg: '#f5f5f5', shape: '#333333' },
  { id: 'banner-3', title: 'LINEN ARCHIVE', subtitle: 'RELAXED SILHOUETTES', bg: '#ece8df', fg: '#111111', shape: '#d7d0c2' },
  { id: 'banner-4', title: 'MAN EDITION', subtitle: 'STRUCTURED OUTERWEAR', bg: '#202428', fg: '#ffffff', shape: '#343b42' },
  { id: 'banner-5', title: 'LEATHER & OBJECTS', subtitle: 'ESSENTIAL ACCESSORIES', bg: '#dfd7cc', fg: '#111111', shape: '#c7baa8' },
  { id: 'banner-6', title: 'SEASON ARCHIVE', subtitle: 'SPECIAL SELECTION', bg: '#0c0c0c', fg: '#ffffff', shape: '#222222' },
];

for (const b of bannerConfigs) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 900" width="1600" height="900">
  <rect width="1600" height="900" fill="${b.bg}"/>
  <rect x="920" y="90" width="560" height="720" fill="${b.shape}"/>
  <circle cx="1200" cy="360" r="160" fill="${b.bg}" opacity="0.35"/>
  <line x1="120" y1="120" x2="1480" y2="120" stroke="${b.fg}" stroke-opacity="0.18" stroke-width="1"/>
  <line x1="120" y1="780" x2="1480" y2="780" stroke="${b.fg}" stroke-opacity="0.18" stroke-width="1"/>
  <text x="120" y="420" font-family="Georgia, serif" font-size="76" letter-spacing="8" fill="${b.fg}">${b.title}</text>
  <text x="124" y="478" font-family="Helvetica, Arial, sans-serif" font-size="18" letter-spacing="6" fill="${b.fg}" opacity="0.72">${b.subtitle}</text>
</svg>`;
  writeFileSync(join(publicImages, 'banners', `${b.id}.svg`), svg, 'utf8');
}

const categorySlugs = [
  'woman-coats',
  'woman-dresses',
  'woman-blazers',
  'woman-knitwear',
  'woman-trousers',
  'man-outerwear',
  'man-shirts',
  'man-trousers',
  'man-knitwear',
  'shoes',
  'bags-accessories',
  'kids-editorial',
];

categorySlugs.forEach((slug, idx) => {
  const p = palettes[idx % palettes.length]!;
  const sil = silhouettes[idx % silhouettes.length]!;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 760" width="600" height="760">
  <rect width="600" height="760" fill="${p.bg}"/>
  ${garmentPath(sil, p)}
  <text x="40" y="64" font-family="Helvetica, Arial, sans-serif" font-size="12" letter-spacing="4" fill="#111111">${slug.toUpperCase()}</text>
</svg>`;
  writeFileSync(join(publicImages, 'categories', `${slug}.svg`), svg, 'utf8');
});

const brandSlugs = [
  'zare-studio',
  'atelier-noir',
  'srpls-edit',
  'linen-archive',
  'monolith-tailoring',
  'urban-minimal',
  'leather-craft',
  'essentials-lab',
];

brandSlugs.forEach((slug, idx) => {
  const dark = idx % 2 === 0;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 540" width="900" height="540">
  <rect width="900" height="540" fill="${dark ? '#121212' : '#efece6'}"/>
  <rect x="60" y="60" width="780" height="420" fill="none" stroke="${dark ? '#ffffff' : '#111111'}" stroke-opacity="0.22"/>
  <text x="450" y="275" text-anchor="middle" font-family="Georgia, serif" font-size="38" letter-spacing="10" fill="${dark ? '#ffffff' : '#111111'}">${slug.replace(/-/g, ' ').toUpperCase()}</text>
</svg>`;
  writeFileSync(join(publicImages, 'brands', `${slug}.svg`), svg, 'utf8');
});

const campaignSlugs = ['winter-tailoring', 'monochrome-evening', 'archive-linen', 'special-prices'];
campaignSlugs.forEach((slug, idx) => {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 620" width="1200" height="620">
  <rect width="1200" height="620" fill="${idx % 2 === 0 ? '#161616' : '#e9e4da'}"/>
  <text x="90" y="315" font-family="Georgia, serif" font-size="54" letter-spacing="8" fill="${idx % 2 === 0 ? '#ffffff' : '#111111'}">${slug.replace(/-/g, ' ').toUpperCase()}</text>
  <text x="94" y="360" font-family="Helvetica, Arial, sans-serif" font-size="14" letter-spacing="5" fill="${idx % 2 === 0 ? '#bbbbbb' : '#555555'}">ZARÉ EDITORIAL CAMPAIGN</text>
</svg>`;
  writeFileSync(join(publicImages, 'campaigns', `${slug}.svg`), svg, 'utf8');
});

console.log('Generated editorial SVG assets successfully.');
