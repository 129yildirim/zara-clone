import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { getAuth } from 'firebase-admin/auth';
import type { DocumentData } from 'firebase-admin/firestore';
import type { Banner, Brand, Campaign, Category, Product } from '../../app/types/product';
import { firebaseCatalogDb } from '../src/firebaseAdmin';

interface SeedCollection {
  collectionName: string;
  fileName: string;
  records: Array<Product | Category | Brand | Campaign | Banner>;
}

function readJson<T>(fileName: string): T {
  const path = join(process.cwd(), 'server-api', 'data', fileName);
  return JSON.parse(readFileSync(path, 'utf8')) as T;
}

async function seedFirestore(): Promise<void> {
  if (!firebaseCatalogDb) {
    throw new Error(
      'Firebase Admin kimlik bilgisi bulunamadı. .env içine FIREBASE_SERVICE_ACCOUNT_PATH ekleyin.',
    );
  }

  const collections: SeedCollection[] = [
    { collectionName: 'products', fileName: 'products.json', records: readJson<Product[]>('products.json') },
    { collectionName: 'categories', fileName: 'categories.json', records: readJson<Category[]>('categories.json') },
    { collectionName: 'brands', fileName: 'brands.json', records: readJson<Brand[]>('brands.json') },
    { collectionName: 'campaigns', fileName: 'campaigns.json', records: readJson<Campaign[]>('campaigns.json') },
    { collectionName: 'banners', fileName: 'banners.json', records: readJson<Banner[]>('banners.json') },
  ];

  const batch = firebaseCatalogDb.batch();
  let total = 0;
  for (const collection of collections) {
    for (const record of collection.records) {
      batch.set(
        firebaseCatalogDb.collection(collection.collectionName).doc(record.id),
        record as unknown as DocumentData,
      );
      total += 1;
    }
    console.log(`${collection.collectionName}: ${collection.records.length} kayıt hazırlandı (${collection.fileName})`);
  }

  await batch.commit();
  console.log(`${total} katalog kaydı Firebase Firestore'a aktarıldı.`);

  const demoEmail = 'demo@zare.studio';
  const demoPassword = 'Demo1234!';
  const auth = getAuth();
  let demoUser;
  try {
    demoUser = await auth.getUserByEmail(demoEmail);
    await auth.updateUser(demoUser.uid, { password: demoPassword, displayName: 'Deniz Yılmaz' });
    console.log('Mevcut demo hesabı güncellendi.');
  } catch (error: unknown) {
    const code =
      typeof error === 'object' && error !== null && 'code' in error ? error.code : undefined;
    if (code !== 'auth/user-not-found') throw error;
    demoUser = await auth.createUser({
      uid: 'demo-user-01',
      email: demoEmail,
      password: demoPassword,
      displayName: 'Deniz Yılmaz',
      emailVerified: true,
    });
    console.log('Firebase Authentication demo hesabı oluşturuldu.');
  }

  const uid = demoUser.uid;
  const userBatch = firebaseCatalogDb.batch();
  userBatch.set(firebaseCatalogDb.collection('users').doc(uid), {
    uid,
    email: demoEmail,
    displayName: 'Deniz Yılmaz',
    newsletterSubscribed: true,
    createdAt: '2026-11-20T10:00:00.000Z',
    updatedAt: new Date().toISOString(),
  });
  userBatch.set(firebaseCatalogDb.collection('carts').doc(uid), {
    uid,
    items: [],
    promoCode: '',
    updatedAt: new Date().toISOString(),
  });
  userBatch.set(firebaseCatalogDb.collection('favorites').doc(uid), {
    uid,
    productIds: ['prod-001', 'prod-037'],
    updatedAt: new Date().toISOString(),
  });
  userBatch.set(firebaseCatalogDb.collection('addresses').doc('addr-seed-1'), {
    id: 'addr-seed-1',
    uid,
    title: 'Ev Adresi',
    fullName: 'Deniz Yılmaz',
    phone: '0532 555 01 90',
    city: 'İstanbul',
    district: 'Beşiktaş',
    postalCode: '34357',
    addressLine: 'Nişantaşı Valikonağı Cad. No: 42 D: 8',
    isDefault: true,
    createdAt: '2026-11-20T10:00:00.000Z',
  });
  userBatch.set(firebaseCatalogDb.collection('orders').doc('ord-seed-1'), {
    id: 'ord-seed-1',
    uid,
    orderNumber: 'ZRE-2026-8410',
    items: [
      {
        id: 'prod-001__ekru__M',
        productId: 'prod-001',
        slug: 'cift-yuzlu-yun-karisimli-kaban-001',
        referenceCode: 'REF. 2101/101',
        title: 'Çift Yüzlü Yün Karışımlı Kaban',
        image: '/images/editorial/woman-coat-01.jpg',
        price: 4490,
        colorName: 'Ekru',
        colorHex: '#e4dfd3',
        size: 'M',
        quantity: 1,
        maxStock: 10,
      },
    ],
    shippingAddress: {
      title: 'Ev Adresi',
      fullName: 'Deniz Yılmaz',
      phone: '0532 555 01 90',
      city: 'İstanbul',
      district: 'Beşiktaş',
      postalCode: '34357',
      addressLine: 'Nişantaşı Valikonağı Cad. No: 42 D: 8',
    },
    shippingMethod: {
      id: 'standard',
      title: 'Standart Kargo',
      subtitle: '2-4 iş günü içinde teslimat',
      eta: '2-4 İş Günü',
      price: 0,
    },
    payment: { method: 'card', cardHolder: 'DENIZ YILMAZ', cardLast4: '4242' },
    subtotal: 4490,
    discount: 0,
    shippingCost: 0,
    total: 4490,
    status: 'delivered',
    createdAt: '2026-12-02T11:30:00.000Z',
    estimatedDelivery: '2026-12-06T18:00:00.000Z',
  });
  for (const [id, rating, title, comment] of [
    ['rev-seed-1', 5, 'Mükemmel kalıp ve tok yün dokusu', 'Omuz düşüşü zarif, kendi bedeninizi alabilirsiniz.'],
    ['rev-seed-2', 4, 'Minimalist ve sıcak tutuyor', 'Kesimi hafif oversize, kumaşı tok duruyor.'],
  ] as const) {
    userBatch.set(firebaseCatalogDb.collection('reviews').doc(id), {
      id,
      productId: 'prod-001',
      productTitle: 'Çift Yüzlü Yün Karışımlı Kaban',
      uid,
      authorName: 'Deniz Yılmaz',
      rating,
      fit: 'true_to_size',
      title,
      comment,
      verifiedPurchase: true,
      createdAt: '2026-12-04T14:20:00.000Z',
    });
  }
  await userBatch.commit();
  console.log('Demo profil, sepet, favoriler, adres, sipariş ve yorumlar Firestore’a yazıldı.');
}

seedFirestore().catch((error: unknown) => {
  const message = error instanceof Error ? error.message : 'Bilinmeyen aktarım hatası.';
  console.error(`[firebase-seed] ${message}`);
  process.exitCode = 1;
});
