import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';

const AUTH_STORAGE_KEY = 'flambo_auth_user_v1';
const ORDERS_STORAGE_KEY = 'flambo_orders_v1';
const RESERVATIONS_STORAGE_KEY = 'flambo_reservations_v1';
const AuthContext = createContext(null);

const loadStoredUser = () => {
  try {
    const raw = localStorage.getItem(AUTH_STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
};

const loadStoredOrders = () => {
  try {
    const raw = localStorage.getItem(ORDERS_STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
};

const loadStoredReservations = () => {
  try {
    const raw = localStorage.getItem(RESERVATIONS_STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(loadStoredUser);
  const [orders, setOrders] = useState(loadStoredOrders);
  const [reservations, setReservations] = useState(loadStoredReservations);

  useEffect(() => {
    try {
      if (user) {
        localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(user));
      } else {
        localStorage.removeItem(AUTH_STORAGE_KEY);
      }
    } catch {
      // Ignore storage errors
    }
  }, [user]);

  useEffect(() => {
    try {
      localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(orders));
    } catch {
      // Ignore storage errors
    }
  }, [orders]);

  useEffect(() => {
    try {
      localStorage.setItem(
        RESERVATIONS_STORAGE_KEY,
        JSON.stringify(reservations)
      );
    } catch {
      // Ignore storage errors
    }
  }, [reservations]);

  const addOrder = useCallback((order) => {
    setOrders((prev) => [order, ...prev]);
  }, []);

  const addReservation = useCallback((reservation) => {
    setReservations((prev) => [reservation, ...prev]);
  }, []);

  const signIn = useCallback(({ email, name }) => {
    const cleanEmail = String(email || '').trim();
    const derivedName =
      name?.trim() ||
      cleanEmail
        .split('@')[0]
        .replace(/[._-]+/g, ' ')
        .replace(/\b\w/g, (c) => c.toUpperCase()) ||
      'Flambo Guest';
    setUser({
      name: derivedName,
      email: cleanEmail,
      phone: '',
      avatar: null,
    });
  }, []);

  const signUp = useCallback(({ name, email, phone }) => {
    setUser({
      name: String(name || '').trim(),
      email: String(email || '').trim(),
      phone: String(phone || '').trim(),
      avatar: null,
    });
  }, []);

  const updateAvatar = useCallback((avatarDataUrl) => {
    setUser((prev) => (prev ? { ...prev, avatar: avatarDataUrl } : prev));
  }, []);

  const signOut = useCallback(() => {
    setUser(null);
  }, []);

  const value = useMemo(
    () => ({
      user,
      orders,
      reservations,
      isAuthenticated: Boolean(user),
      signIn,
      signUp,
      updateAvatar,
      signOut,
      addOrder,
      addReservation,
    }),
    [
      user,
      orders,
      reservations,
      signIn,
      signUp,
      updateAvatar,
      signOut,
      addOrder,
      addReservation,
    ]
  );

  return React.createElement(AuthContext.Provider, { value }, children);
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return ctx;
};
