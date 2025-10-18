import { create } from "zustand";
import { persist, PersistStorage } from "zustand/middleware";
import axios from "axios";
import Cookies from 'js-cookie';  // Add this

// ==========================
// Interfaces / Types
// ==========================
interface CartItem {
  serving?: string;
  color?: string;
  id: string;
  name: string;
  price: number;
  quantity: number;
  image: string;
  size?: string;
  flavour?: string;
}

interface WishlistItem {
  id: string;
  name: string;
  price: string;
  image: string;
}

interface Coupon {
  code: string;
  discount: number;
}

interface UserInfo {
  name: string;
  email: string;
  role: "admin" | "user";
  image?: string;
  token?: string;
}

interface StoreState {
  theme: "light" | "dark";
  cart: CartItem[];
  wishlist: WishlistItem[];
  coupon: Coupon | null;
  role: "admin" | "user" | null;
  userInfo: UserInfo | null;

  toggleTheme: () => void;

  addToCart: (item: CartItem) => void;
  removeFromCart: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  clearCart: () => void;

  addToWishlist: (item: WishlistItem) => void;
  removeFromWishlist: (id: string) => void;
  clearWishlist: () => void;

  applyCoupon: (coupon: Coupon | null) => void;
  setRole: (role: "admin" | "user" | null) => void;
  setUserInfo: (info: UserInfo | null) => void;
  

  // ✅ Auth methods
  registerUser: (name: string, email: string, password: string) => Promise<any>;
  loginUser: (email: string, password: string) => Promise<any>;
  logoutUser: () => Promise<void>;
  forgotPassword: (email: string) => Promise<any>;
  resetPassword: (token: string, password: string) => Promise<any>;
  updatePassword: (currentPassword: string, newPassword: string) => Promise<any>;
}

// ==========================
// Custom Storage for Zustand Persist
// ==========================
const customStorage: PersistStorage<StoreState> = {
  getItem: (name) => {
    const item = localStorage.getItem(name);
    return item ? JSON.parse(item) : null;
  },
  setItem: (name, value) => localStorage.setItem(name, JSON.stringify(value)),
  removeItem: (name) => localStorage.removeItem(name),
};

// ==========================
// Axios Config (Global)
// ==========================
axios.defaults.withCredentials = true;
axios.defaults.baseURL = `${process.env.NEXT_PUBLIC_API_BASE_URL}`; // change for production if needed

// ==========================
// Zustand Store
// ==========================
export const useStore = create<StoreState>()(
  persist(
    (set, get) => ({
      theme: "light",
      cart: [],
      wishlist: [],
      coupon: null,
      role: null,
      userInfo: null,

      // ------------------------
      // THEME
      // ------------------------
      toggleTheme: () =>
        set({ theme: get().theme === "light" ? "dark" : "light" }),

      // ------------------------
      // CART
      // ------------------------
      addToCart: (item) =>
        set((state) => {
          const existingItem = state.cart.find(
            (cartItem) => cartItem.id === item.id
          );
          if (existingItem) {
            return {
              cart: state.cart.map((cartItem) =>
                cartItem.id === item.id
                  ? {
                      ...cartItem,
                      quantity: Math.max(1, cartItem.quantity + item.quantity),
                    }
                  : cartItem
              ),
            };
          }
          return {
            cart: [
              ...state.cart,
              { ...item, quantity: Math.max(1, item.quantity || 1) },
            ],
          };
        }),

      removeFromCart: (id) =>
        set((state) => ({
          cart: state.cart.filter((item) => item.id !== id),
        })),

      updateQuantity: (id, quantity) =>
        set((state) => ({
          cart: state.cart.map((item) =>
            item.id === id ? { ...item, quantity: Math.max(1, quantity) } : item
          ),
        })),

      clearCart: () => set({ cart: [] }),

      // ------------------------
      // WISHLIST
      // ------------------------
      addToWishlist: (item) =>
        set((state) => ({
          wishlist: [...state.wishlist, item],
        })),

      removeFromWishlist: (id) =>
        set((state) => ({
          wishlist: state.wishlist.filter((item) => item.id !== id),
        })),

      clearWishlist: () => set({ wishlist: [] }),

      // ------------------------
      // COUPON
      // ------------------------
      applyCoupon: (coupon) => set({ coupon }),

      // ------------------------
      // USER INFO
      // ------------------------
      setRole: (role) => set({ role }),
      setUserInfo: (info) => set({ userInfo: info }),

      // ------------------------
      // AUTH
      // ------------------------
      registerUser: async (name, email, password) => {
        const res = await axios.post("/auth/register", {
          name,
          email,
          password,
        });
        return res.data;
      },

      // loginUser: async (email, password) => {
      //   const res = await axios.post(
      //     "/auth/login",
      //     { email, password },
      //     { withCredentials: true }
      //   );

      //   const user = res.data.user;
      //   const token = res.data.token;
      //   set({
      //     userInfo: { ...user, token },
      //     role: user.role,
      //   });

      //   return res.data;
      // },


loginUser: async (email, password) => {
  const res = await axios.post(
    "/auth/login",
    { email, password },
    { withCredentials: true }
  );

  const user = res.data.user;
  const token = res.data.token;
  set({
    userInfo: { ...user, token },
    role: user.role,
  });

  // ✅ Set cookie for frontend domain (non-httpOnly, kyuki client-side set)
  Cookies.set('token', token, {
    expires: 7,  // 7 days
    secure: process.env.NODE_ENV === 'production',  // HTTPS in prod
    sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'lax',  // Cross-origin safe
    path: '/',  // Default
  });

  return res.data;
},

//       logoutUser: async () => {
//   await axios.post("/auth/logout", { withCredentials: true }); // ✅ correct
//   set({ userInfo: null, role: null });
// },

logoutUser: async () => {
  await axios.post("/auth/logout", { withCredentials: true });
  set({ userInfo: null, role: null });
  Cookies.remove('token');  // Remove frontend cookie
},

      forgotPassword: async (email) => {
        const res = await axios.post("/auth/forgot-password", { email });
        return res.data;
      },

      resetPassword: async (token, password) => {
        const res = await axios.post(`/auth/reset-password/${token}`, {
          password,
        });
        return res.data;
      },

      updatePassword: async (currentPassword, newPassword) => {
        const res = await axios.put(
          "/auth/update-password",
          { currentPassword, newPassword },
          { withCredentials: true }
        );
        return res.data;
      },
      handleGoogleCallback: async (token) => {
  const res = await axios.get("/auth/google/callback", {
    headers: { Authorization: `Bearer ${token}` },
    withCredentials: true,
  });

  const user = res.data.user;
  set({
    userInfo: { ...user, token },
    role: user.role,
  });

  Cookies.set("token", token, {
    expires: 7,
    secure: process.env.NODE_ENV === "production",
    sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
    path: "/",
  });

  return res.data;
},
    }),
    {
      name: "ecommerce-store",
      storage: customStorage,
    }
  )
);
