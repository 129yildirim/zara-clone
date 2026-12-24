import type { CartItem } from './cart';
import type { Address } from './user';

export type OrderStatus =
  | 'confirmed'
  | 'preparing'
  | 'shipped'
  | 'delivered'
  | 'cancelled';

export type ShippingMethodId = 'standard' | 'express' | 'store_pickup';

export interface ShippingOption {
  id: ShippingMethodId;
  title: string;
  subtitle: string;
  eta: string;
  price: number;
}

export interface PaymentSummary {
  method: 'card' | 'cash_on_delivery';
  cardHolder?: string;
  cardLast4?: string;
}

export interface Order {
  id: string;
  orderNumber: string;
  uid: string;
  items: CartItem[];
  shippingAddress: Omit<Address, 'id' | 'uid' | 'createdAt' | 'isDefault'>;
  shippingMethod: ShippingOption;
  payment: PaymentSummary;
  subtotal: number;
  discount: number;
  shippingCost: number;
  total: number;
  promoCode?: string;
  status: OrderStatus;
  notes?: string;
  createdAt: string;
  estimatedDelivery: string;
}
