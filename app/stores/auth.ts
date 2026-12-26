import { defineStore } from 'pinia';
import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  updateProfile,
} from 'firebase/auth';
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  query,
  setDoc,
  updateDoc,
  where,
} from 'firebase/firestore';
import type {
  Address,
  AddressFormPayload,
  Order,
  Review,
  UserProfile,
} from '~/types';

const DEMO_SESSION_KEY = 'zare_demo_session_v1';
const LOCAL_ADDRESSES_KEY = 'zare_addresses_v1';
const LOCAL_ORDERS_KEY = 'zare_orders_v1';
const LOCAL_REVIEWS_KEY = 'zare_reviews_v1';

const SEED_REVIEWS: Review[] = [
  {
    id: 'rev-seed-1',
    productId: 'prod-001',
    productTitle: 'Çift Yüzlü Yün Karışımlı Kaban',
    uid: 'demo-user-01',
    authorName: 'Selin Aksoy',
    rating: 5,
    fit: 'true_to_size',
    title: 'Mükemmel kalıp ve tok yün dokusu',
    comment: 'Omuz düşüşü çok zarif. Kendi bedeninizi alabilirsiniz, astarı sayesinde katmanlamaya uygun.',
    verifiedPurchase: true,
    createdAt: '2026-12-04T14:20:00Z',
  },
  {
    id: 'rev-seed-2',
    productId: 'prod-001',
    productTitle: 'Çift Yüzlü Yün Karışımlı Kaban',
    uid: 'demo-user-02',
    authorName: 'Derin Kaya',
    rating: 4,
    fit: 'large',
    title: 'Minimalist ve sıcak tutuyor',
    comment: 'Kesimi hafif oversize. Daha net bir duruş için bir beden küçük tercih edilebilir.',
    verifiedPurchase: true,
    createdAt: '2026-12-10T09:15:00Z',
  },
];

const SEED_ADDRESSES: Address[] = [
  {
    id: 'addr-seed-1',
    uid: 'demo-user-01',
    title: 'Ev Adresi',
    fullName: 'Deniz Yılmaz',
    phone: '0532 555 01 90',
    city: 'İstanbul',
    district: 'Beşiktaş',
    postalCode: '34357',
    addressLine: 'Nişantaşı Valikonağı Cad. No: 42 D: 8',
    isDefault: true,
    createdAt: '2026-11-20T10:00:00Z',
  },
];

const SEED_ORDERS: Order[] = [
  {
    id: 'ord-seed-1',
    orderNumber: 'ZRE-2026-8410',
    uid: 'demo-user-01',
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
    payment: {
      method: 'card',
      cardHolder: 'DENIZ YILMAZ',
      cardLast4: '4242',
    },
    subtotal: 4490,
    discount: 0,
    shippingCost: 0,
    total: 4490,
    status: 'delivered',
    createdAt: '2026-12-02T11:30:00Z',
    estimatedDelivery: '2026-12-06T18:00:00Z',
  },
];

export const useAuthStore = defineStore('auth', {
  state: () => ({
    user: null as UserProfile | null,
    addresses: [] as Address[],
    orders: [] as Order[],
    reviews: [...SEED_REVIEWS] as Review[],
    loading: false,
    initialized: false,
    error: null as string | null,
  }),

  getters: {
    isAuthenticated(state): boolean {
      return Boolean(state.user);
    },
    uid(state): string | null {
      return state.user?.uid ?? null;
    },
    defaultAddress(state): Address | null {
      return state.addresses.find((a) => a.isDefault) ?? state.addresses[0] ?? null;
    },
    userReviews(state): Review[] {
      if (!state.user) return [];
      return state.reviews.filter((r) => r.uid === state.user?.uid);
    },
  },

  actions: {
    loadLocalUserData(uid: string): void {
      if (!import.meta.client) return;
      try {
        const addrRaw = window.localStorage.getItem(LOCAL_ADDRESSES_KEY);
        const parsedAddrs = addrRaw ? (JSON.parse(addrRaw) as Address[]) : SEED_ADDRESSES;
        this.addresses = parsedAddrs.filter((a) => a.uid === uid || uid === 'demo-user-01');

        const ordRaw = window.localStorage.getItem(LOCAL_ORDERS_KEY);
        const parsedOrds = ordRaw ? (JSON.parse(ordRaw) as Order[]) : SEED_ORDERS;
        this.orders = parsedOrds.filter((o) => o.uid === uid || uid === 'demo-user-01');

        const revRaw = window.localStorage.getItem(LOCAL_REVIEWS_KEY);
        if (revRaw) {
          this.reviews = JSON.parse(revRaw) as Review[];
        }
      } catch {
        this.addresses = uid === 'demo-user-01' ? [...SEED_ADDRESSES] : [];
        this.orders = uid === 'demo-user-01' ? [...SEED_ORDERS] : [];
      }
    },

    persistLocalAddresses(): void {
      if (!import.meta.client) return;
      window.localStorage.setItem(LOCAL_ADDRESSES_KEY, JSON.stringify(this.addresses));
    },

    persistLocalOrders(): void {
      if (!import.meta.client) return;
      window.localStorage.setItem(LOCAL_ORDERS_KEY, JSON.stringify(this.orders));
    },

    persistLocalReviews(): void {
      if (!import.meta.client) return;
      window.localStorage.setItem(LOCAL_REVIEWS_KEY, JSON.stringify(this.reviews));
    },

    async initAuth(): Promise<void> {
      if (!import.meta.client || this.initialized) return;

      const cartStore = useCartStore();
      const favoritesStore = useFavoritesStore();
      cartStore.hydrateFromStorage();
      favoritesStore.hydrateFromStorage();

      const { $firebase } = useNuxtApp();

      if ($firebase?.isConfigured && $firebase.auth) {
        await new Promise<void>((resolve) => {
          const unsubscribe = onAuthStateChanged($firebase.auth!, async (fbUser) => {
            if (fbUser) {
              this.user = {
                uid: fbUser.uid,
                email: fbUser.email ?? '',
                displayName: fbUser.displayName ?? fbUser.email?.split('@')[0] ?? 'ZARÉ Üyesi',
                newsletterSubscribed: true,
                createdAt: fbUser.metadata.creationTime ?? new Date().toISOString(),
                updatedAt: new Date().toISOString(),
              };
              await this.loadUserFirestoreData(fbUser.uid);
              await cartStore.loadFromFirestore(fbUser.uid);
              await favoritesStore.loadFromFirestore(fbUser.uid);
            } else {
              this.user = null;
              this.addresses = [];
              this.orders = [];
              this.reviews = [...SEED_REVIEWS];
              window.localStorage.removeItem(DEMO_SESSION_KEY);
            }
            await this.loadReviewsFromFirestore();
            this.initialized = true;
            unsubscribe();
            resolve();
          });
        });
      } else {
        this.restoreDemoSession();
        this.initialized = true;
      }
    },

    async loadReviewsFromFirestore(): Promise<void> {
      const { $firebase } = useNuxtApp();
      if (!$firebase?.isConfigured || !$firebase.db) return;

      try {
        const snapshot = await getDocs(collection($firebase.db, 'reviews'));
        if (!snapshot.empty) {
          this.reviews = snapshot.docs.map((reviewDoc) => ({
            ...(reviewDoc.data() as Omit<Review, 'id'>),
            id: reviewDoc.id,
          }));
        }
      } catch {
        // Keep the local sample reviews when Firestore is unavailable.
      }
    },

    restoreDemoSession(): void {
      if (!import.meta.client) return;
      try {
        const raw = window.localStorage.getItem(DEMO_SESSION_KEY);
        if (raw) {
          const parsed = JSON.parse(raw) as UserProfile;
          this.user = parsed;
          this.loadLocalUserData(parsed.uid);
        }
      } catch {
        // No active demo session
      }
    },

    async loadUserFirestoreData(uid: string): Promise<void> {
      const { $firebase } = useNuxtApp();
      if (!$firebase?.isConfigured || !$firebase.db) return;
      const [profileSnap, addrSnap, ordSnap, reviewSnap] = await Promise.all([
        getDoc(doc($firebase.db, 'users', uid)),
        getDocs(query(collection($firebase.db, 'addresses'), where('uid', '==', uid))),
        getDocs(query(collection($firebase.db, 'orders'), where('uid', '==', uid))),
        getDocs(query(collection($firebase.db, 'reviews'), where('uid', '==', uid))),
      ]);
      const storedProfile = profileSnap.exists() ? profileSnap.data() as UserProfile : undefined;
      if (storedProfile && this.user) {
        this.user = { ...this.user, ...storedProfile };
      } else if (this.user) {
        await setDoc(doc($firebase.db, 'users', uid), this.user, { merge: true });
      }
      this.addresses = addrSnap.docs.map((d) => ({ ...(d.data() as Omit<Address, 'id'>), id: d.id }));
      this.orders = ordSnap.docs
        .map((d) => ({ ...(d.data() as Omit<Order, 'id'>), id: d.id }))
        .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
      this.reviews = [...SEED_REVIEWS, ...reviewSnap.docs.map((d) => ({ ...(d.data() as Omit<Review, 'id'>), id: d.id }))];
    },

    async loginWithEmail(email: string, password: string): Promise<void> {
      this.loading = true;
      this.error = null;
      const { $firebase } = useNuxtApp();

      try {
        if ($firebase?.isConfigured && $firebase.auth) {
          const cred = await signInWithEmailAndPassword($firebase.auth, email, password);
          this.user = {
            uid: cred.user.uid,
            email: cred.user.email ?? email,
            displayName: cred.user.displayName ?? email.split('@')[0] ?? 'ZARÉ Üyesi',
            newsletterSubscribed: true,
            createdAt: cred.user.metadata.creationTime ?? new Date().toISOString(),
            updatedAt: new Date().toISOString(),
          };
          await this.loadUserFirestoreData(cred.user.uid);
          return;
        }

        // Demo / Offline Auth Mode
        if (password.length < 6) {
          throw new Error('Şifre en az 6 karakter olmalıdır.');
        }
        const isDemo = email.toLowerCase() === 'demo@zare.studio';
        const profile: UserProfile = {
          uid: isDemo ? 'demo-user-01' : `local-${email.toLowerCase().replace(/[^a-z0-9]/g, '')}`,
          email,
          displayName: isDemo ? 'Deniz Yılmaz' : (email.split('@')[0] ?? 'ZARÉ Üyesi'),
          phone: isDemo ? '0532 555 01 90' : '',
          preferredSection: 'woman',
          newsletterSubscribed: true,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        };
        this.user = profile;
        if (import.meta.client) {
          window.localStorage.setItem(DEMO_SESSION_KEY, JSON.stringify(profile));
        }
        this.loadLocalUserData(profile.uid);
      } catch (err) {
        this.error = err instanceof Error ? err.message : 'Giriş yapılamadı.';
        throw err;
      } finally {
        this.loading = false;
      }
    },

    async registerWithEmail(displayName: string, email: string, password: string): Promise<void> {
      this.loading = true;
      this.error = null;
      const { $firebase } = useNuxtApp();

      try {
        if ($firebase?.isConfigured && $firebase.auth) {
          const cred = await createUserWithEmailAndPassword($firebase.auth, email, password);
          await updateProfile(cred.user, { displayName });
          const profile: UserProfile = {
            uid: cred.user.uid,
            email,
            displayName,
            newsletterSubscribed: true,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
          };
          if ($firebase.db) {
            await setDoc(doc($firebase.db, 'users', cred.user.uid), profile);
          }
          this.user = profile;
          return;
        }

        const profile: UserProfile = {
          uid: `local-${Date.now()}`,
          email,
          displayName,
          preferredSection: 'woman',
          newsletterSubscribed: true,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        };
        this.user = profile;
        if (import.meta.client) {
          window.localStorage.setItem(DEMO_SESSION_KEY, JSON.stringify(profile));
        }
        this.loadLocalUserData(profile.uid);
      } catch (err) {
        this.error = err instanceof Error ? err.message : 'Kayıt işlemi başarısız oldu.';
        throw err;
      } finally {
        this.loading = false;
      }
    },

    async loginWithGoogle(): Promise<void> {
      this.loading = true;
      this.error = null;
      const { $firebase } = useNuxtApp();

      try {
        if ($firebase?.isConfigured && $firebase.auth && $firebase.googleProvider) {
          const cred = await signInWithPopup($firebase.auth, $firebase.googleProvider);
          this.user = {
            uid: cred.user.uid,
            email: cred.user.email ?? '',
            displayName: cred.user.displayName ?? 'Google Kullanıcısı',
            newsletterSubscribed: true,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
          };
          await this.loadUserFirestoreData(cred.user.uid);
          return;
        }

        await this.loginWithEmail('demo@zare.studio', 'Demo1234!');
      } catch (err) {
        this.error = err instanceof Error ? err.message : 'Google ile giriş başarısız.';
        throw err;
      } finally {
        this.loading = false;
      }
    },

    async resetPassword(email: string): Promise<void> {
      this.loading = true;
      this.error = null;
      const { $firebase } = useNuxtApp();

      try {
        if ($firebase?.isConfigured && $firebase.auth) {
          await sendPasswordResetEmail($firebase.auth, email);
        }
      } catch (err) {
        this.error = err instanceof Error ? err.message : 'Şifre sıfırlama e-postası gönderilemedi.';
        throw err;
      } finally {
        this.loading = false;
      }
    },

    async logout(): Promise<void> {
      const { $firebase } = useNuxtApp();
      if ($firebase?.isConfigured && $firebase.auth) {
        try {
          await signOut($firebase.auth);
        } catch {
          // Ignore signout failure
        }
      }
      if (import.meta.client) {
        window.localStorage.removeItem(DEMO_SESSION_KEY);
      }
      this.user = null;
      this.addresses = [];
      this.orders = [];
    },

    async updateUserProfile(updates: Partial<Pick<UserProfile, 'displayName' | 'phone' | 'preferredSection' | 'newsletterSubscribed'>>): Promise<void> {
      if (!this.user) return;
      this.user = {
        ...this.user,
        ...updates,
        updatedAt: new Date().toISOString(),
      };
      if (import.meta.client) {
        window.localStorage.setItem(DEMO_SESSION_KEY, JSON.stringify(this.user));
      }
      const { $firebase } = useNuxtApp();
      if ($firebase?.isConfigured && $firebase.db) {
        await setDoc(doc($firebase.db, 'users', this.user.uid), this.user, { merge: true });
      }
    },

    async saveAddress(payload: AddressFormPayload, existingId?: string): Promise<Address> {
      const uid = this.user?.uid ?? 'demo-user-01';
      if (payload.isDefault) {
        this.addresses = this.addresses.map((a) => ({ ...a, isDefault: false }));
      }

      if (existingId) {
        let updated: Address | null = null;
        this.addresses = this.addresses.map((a) => {
          if (a.id === existingId) {
            updated = { ...a, ...payload };
            return updated;
          }
          return a;
        });
        const { $firebase } = useNuxtApp();
        if ($firebase?.isConfigured && $firebase.db) {
          await updateDoc(doc($firebase.db, 'addresses', existingId), { ...payload });
        } else this.persistLocalAddresses();
        return updated ?? this.addresses[0]!;
      }

      const newAddress: Address = {
        id: `addr-${Date.now()}`,
        uid,
        ...payload,
        isDefault: payload.isDefault || this.addresses.length === 0,
        createdAt: new Date().toISOString(),
      };

      const { $firebase } = useNuxtApp();
      if ($firebase?.isConfigured && $firebase.db) {
        const ref = await addDoc(collection($firebase.db, 'addresses'), newAddress);
        newAddress.id = ref.id;
      } else this.persistLocalAddresses();

      this.addresses = [newAddress, ...this.addresses];
      return newAddress;
    },

    async deleteAddress(addressId: string): Promise<void> {
      const { $firebase } = useNuxtApp();
      if ($firebase?.isConfigured && $firebase.db) {
        await deleteDoc(doc($firebase.db, 'addresses', addressId));
      }
      this.addresses = this.addresses.filter((a) => a.id !== addressId);
      if (!$firebase?.isConfigured) this.persistLocalAddresses();
    },

    async createOrder(orderPayload: Omit<Order, 'id' | 'orderNumber' | 'uid' | 'status' | 'createdAt' | 'estimatedDelivery'>): Promise<Order> {
      const uid = this.user?.uid ?? 'demo-user-01';
      const now = new Date();
      const eta = new Date(now.getTime() + 4 * 24 * 60 * 60 * 1000);
      const order: Order = {
        ...orderPayload,
        id: `ord-${Date.now()}`,
        orderNumber: `ZRE-${now.getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`,
        uid,
        status: 'confirmed',
        createdAt: now.toISOString(),
        estimatedDelivery: eta.toISOString(),
      };

      const { $firebase } = useNuxtApp();
      if ($firebase?.isConfigured && $firebase.db && this.user) {
        const ref = await addDoc(collection($firebase.db, 'orders'), order);
        order.id = ref.id;
      } else this.persistLocalOrders();

      this.orders = [order, ...this.orders];
      return order;
    },

    getReviewsByProduct(productId: string): Review[] {
      return this.reviews.filter((r) => r.productId === productId);
    },

    async addReview(payload: {
      productId: string;
      productTitle: string;
      rating: number;
      fit: 'small' | 'true_to_size' | 'large';
      title: string;
      comment: string;
    }): Promise<Review> {
      const uid = this.user?.uid ?? 'demo-user-01';
      const review: Review = {
        id: `rev-${Date.now()}`,
        productId: payload.productId,
        productTitle: payload.productTitle,
        uid,
        authorName: this.user?.displayName ?? 'ZARÉ Müşterisi',
        rating: payload.rating,
        fit: payload.fit,
        title: payload.title,
        comment: payload.comment,
        verifiedPurchase: true,
        createdAt: new Date().toISOString(),
      };

      const { $firebase } = useNuxtApp();
      if ($firebase?.isConfigured && $firebase.db && this.user) {
        const ref = await addDoc(collection($firebase.db, 'reviews'), review);
        review.id = ref.id;
      } else this.persistLocalReviews();

      this.reviews = [review, ...this.reviews];
      return review;
    },
  },
});
