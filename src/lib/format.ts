import type { TravelPackage } from '../data/types';

const inrFormatter = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0,
});

export const inr = (value: number): string => inrFormatter.format(value);

export const toISODate = (date: Date): string => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

export const dateFromToday = (days: number): string => {
  const date = new Date();
  date.setHours(12, 0, 0, 0);
  date.setDate(date.getDate() + days);
  return toISODate(date);
};

export const formatDate = (iso: string): string => {
  if (!iso) return '';
  const date = new Date(`${iso}T12:00:00`);
  if (Number.isNaN(date.getTime())) return iso;
  return date.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
};

export const formatDateTime = (iso: string): string => {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return iso;
  return date.toLocaleString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  });
};

export const ROOM_TYPES = [
  {
    id: 'standard',
    label: 'Comfort',
    description: 'Cosy standard room · breakfast included',
    multiplier: 1,
  },
  {
    id: 'deluxe',
    label: 'Deluxe',
    description: 'Larger room or cottage · breakfast included',
    multiplier: 1.15,
  },
  {
    id: 'premium',
    label: 'Premium',
    description: 'Suite or signature view · breakfast included',
    multiplier: 1.32,
  },
] as const;

export type RoomTypeId = (typeof ROOM_TYPES)[number]['id'];

export const ADDONS = [
  {
    id: 'insurance',
    label: 'Travel protection',
    description: 'Trip cancellation and medical cover',
    price: 1499,
    per: 'person',
  },
  {
    id: 'transfers',
    label: 'Private airport transfers',
    description: 'Both ways, in a private AC car',
    price: 2499,
    per: 'booking',
  },
  {
    id: 'dinner',
    label: 'Candlelight dinner',
    description: 'A special evening for two',
    price: 3499,
    per: 'booking',
  },
  {
    id: 'photos',
    label: 'Holiday photoshoot',
    description: '60-minute shoot with 25 edited photos',
    price: 4999,
    per: 'booking',
  },
] as const;

export type AddonId = (typeof ADDONS)[number]['id'];
export type PaymentOption = 'advance' | 'full';

export interface PriceBreakdown {
  adultFare: number;
  childFare: number;
  adultsTotal: number;
  childrenTotal: number;
  roomSurcharge: number;
  accommodation: number;
  addonsTotal: number;
  subtotal: number;
  taxes: number;
  total: number;
  amountPaid: number;
  balance: number;
  addonLines: { id: AddonId; label: string; amount: number }[];
}

export const calculatePrice = (
  pkg: Pick<TravelPackage, 'price'>,
  adults: number,
  children: number,
  roomTypeId: RoomTypeId,
  addonIds: AddonId[],
  paymentOption: PaymentOption,
): PriceBreakdown => {
  const room = ROOM_TYPES.find((item) => item.id === roomTypeId) ?? ROOM_TYPES[0];
  const adultFare = pkg.price;
  const childFare = Math.round((pkg.price * 0.6) / 100) * 100;
  const adultsTotal = adultFare * adults;
  const childrenTotal = childFare * children;
  const baseBeforeRoom = adultsTotal + childrenTotal;
  const roomSurcharge = Math.round((baseBeforeRoom * (room.multiplier - 1)) / 100) * 100;
  const accommodation = baseBeforeRoom + roomSurcharge;

  const addonLines = ADDONS.filter((addon) => addonIds.includes(addon.id)).map((addon) => ({
    id: addon.id,
    label: addon.label,
    amount: addon.per === 'person' ? addon.price * (adults + children) : addon.price,
  }));
  const addonsTotal = addonLines.reduce((sum, line) => sum + line.amount, 0);
  const subtotal = accommodation + addonsTotal;
  const taxes = Math.round(subtotal * 0.05);
  const total = subtotal + taxes;
  const amountPaid =
    paymentOption === 'advance' ? Math.round((total * 0.2) / 10) * 10 : total;

  return {
    adultFare,
    childFare,
    adultsTotal,
    childrenTotal,
    roomSurcharge,
    accommodation,
    addonsTotal,
    subtotal,
    taxes,
    total,
    amountPaid,
    balance: total - amountPaid,
    addonLines,
  };
};
