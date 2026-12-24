export interface UserProfile {
  uid: string;
  email: string;
  displayName: string;
  phone?: string;
  preferredSection?: 'woman' | 'man' | 'kids';
  newsletterSubscribed: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface Address {
  id: string;
  uid: string;
  title: string; // Ev, İş, Atölye
  fullName: string;
  phone: string;
  city: string;
  district: string;
  postalCode: string;
  addressLine: string;
  isDefault: boolean;
  createdAt: string;
}

export interface AddressFormPayload {
  title: string;
  fullName: string;
  phone: string;
  city: string;
  district: string;
  postalCode: string;
  addressLine: string;
  isDefault: boolean;
}

export interface Review {
  id: string;
  productId: string;
  productTitle: string;
  uid: string;
  authorName: string;
  rating: number;
  fit: 'small' | 'true_to_size' | 'large';
  title: string;
  comment: string;
  verifiedPurchase: boolean;
  createdAt: string;
}

export interface FavoriteItem {
  productId: string;
  addedAt: string;
}
