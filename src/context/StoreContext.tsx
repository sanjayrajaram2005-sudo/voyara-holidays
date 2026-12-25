import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import type { TravelPackage } from '../data/types';
import type { AddonId, PaymentOption, PriceBreakdown, RoomTypeId } from '../lib/format';

export type BookingStatus = 'confirmed' | 'cancelled';

export interface BookingLead {
  fullName: string;
  email: string;
  phone: string;
  city: string;
}

export interface Booking {
  id: string;
  packageId: string;
  packageSlug: string;
  packageTitle: string;
  packageImage: string;
  destination: string;
  travelDate: string;
  createdAt: string;
  lead: BookingLead;
  adults: number;
  children: number;
  roomType: RoomTypeId;
  addons: AddonId[];
  paymentOption: PaymentOption;
  specialRequests: string;
  price: PriceBreakdown;
  status: BookingStatus;
}

export type BookingInput = Omit<Booking, 'id' | 'createdAt' | 'status'>;

export interface Enquiry {
  id: string;
  name: string;
  email: string;
  phone: string;
  destination: string;
  month: string;
  travellers: string;
  message: string;
  createdAt: string;
}

export type EnquiryInput = Omit<Enquiry, 'id' | 'createdAt'>;

interface StoreValue {
  wishlist: string[];
  isSaved: (packageId: string) => boolean;
  toggleWishlist: (pkg: TravelPackage) => void;
  bookings: Booking[];
  createBooking: (input: BookingInput) => Booking;
  cancelBooking: (bookingId: string) => boolean;
  enquiries: Enquiry[];
  addEnquiry: (input: EnquiryInput) => Enquiry;
  notify: (message: string) => void;
}

const WISHLIST_KEY = 'voyara.wishlist.v1';
const BOOKINGS_KEY = 'voyara.bookings.v1';
const ENQUIRIES_KEY = 'voyara.enquiries.v1';

const StoreContext = createContext<StoreValue | null>(null);

const readStorage = <T,>(key: string, fallback: T): T => {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
};

const writeStorage = (key: string, value: unknown): void => {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // The site still works in memory when storage is blocked.
  }
};

const randomCode = (length: number): string => {
  const alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let code = '';
  for (let index = 0; index < length; index += 1) {
    code += alphabet[Math.floor(Math.random() * alphabet.length)];
  }
  return code;
};

export function StoreProvider({ children }: { children: ReactNode }) {
  const [wishlist, setWishlist] = useState<string[]>(() =>
    readStorage<string[]>(WISHLIST_KEY, []),
  );
  const [bookings, setBookings] = useState<Booking[]>(() =>
    readStorage<Booking[]>(BOOKINGS_KEY, []),
  );
  const [enquiries, setEnquiries] = useState<Enquiry[]>(() =>
    readStorage<Enquiry[]>(ENQUIRIES_KEY, []),
  );
  const [toast, setToast] = useState<string | null>(null);
  const toastTimer = useRef<number | undefined>(undefined);

  useEffect(() => {
    writeStorage(WISHLIST_KEY, wishlist);
  }, [wishlist]);

  useEffect(() => {
    writeStorage(BOOKINGS_KEY, bookings);
  }, [bookings]);

  useEffect(() => {
    writeStorage(ENQUIRIES_KEY, enquiries);
  }, [enquiries]);

  useEffect(
    () => () => {
      window.clearTimeout(toastTimer.current);
    },
    [],
  );

  const notify = useCallback((message: string) => {
    setToast(message);
    window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setToast(null), 3400);
  }, []);

  const isSaved = useCallback(
    (packageId: string) => wishlist.includes(packageId),
    [wishlist],
  );

  const toggleWishlist = useCallback(
    (pkg: TravelPackage) => {
      const exists = wishlist.includes(pkg.id);
      setWishlist(exists ? wishlist.filter((id) => id !== pkg.id) : [...wishlist, pkg.id]);
      notify(exists ? `${pkg.title} removed from your saved trips` : `${pkg.title} saved to your trips`);
    },
    [wishlist, notify],
  );

  const createBooking = useCallback(
    (input: BookingInput): Booking => {
      let id = `VY-${randomCode(6)}`;
      while (bookings.some((booking) => booking.id === id)) {
        id = `VY-${randomCode(6)}`;
      }
      const booking: Booking = {
        ...input,
        id,
        createdAt: new Date().toISOString(),
        status: 'confirmed',
      };
      setBookings([booking, ...bookings]);
      return booking;
    },
    [bookings],
  );

  const cancelBooking = useCallback(
    (bookingId: string): boolean => {
      const target = bookings.find((booking) => booking.id === bookingId);
      if (!target || target.status !== 'confirmed') return false;
      setBookings(
        bookings.map((booking) =>
          booking.id === bookingId ? { ...booking, status: 'cancelled' as const } : booking,
        ),
      );
      notify(`Booking ${bookingId} cancelled`);
      return true;
    },
    [bookings, notify],
  );

  const addEnquiry = useCallback((input: EnquiryInput): Enquiry => {
    const id = `ENQ-${randomCode(5)}`;
    const enquiry: Enquiry = {
      ...input,
      id,
      createdAt: new Date().toISOString(),
    };
    setEnquiries([enquiry, ...enquiries]);
    return enquiry;
  }, [enquiries]);

  const value = useMemo<StoreValue>(
    () => ({
      wishlist,
      isSaved,
      toggleWishlist,
      bookings,
      createBooking,
      cancelBooking,
      enquiries,
      addEnquiry,
      notify,
    }),
    [
      wishlist,
      isSaved,
      toggleWishlist,
      bookings,
      createBooking,
      cancelBooking,
      enquiries,
      addEnquiry,
      notify,
    ],
  );

  return (
    <StoreContext.Provider value={value}>
      {children}
      <div className={`toast ${toast ? 'is-visible' : ''}`} role="status" aria-live="polite">
        {toast}
      </div>
    </StoreContext.Provider>
  );
}

export function useStore(): StoreValue {
  const context = useContext(StoreContext);
  if (!context) {
    throw new Error('useStore must be used inside StoreProvider');
  }
  return context;
}
