import type { Product } from "@/ts/types";
import { create } from "zustand";
import { persist } from "zustand/middleware";

export interface CartItem {
  quantity: number;
  product: Product;
}

interface Store {
  cart: CartItem[];
  addToCart: (product: Product) => void;
  resetCart: () => void;
  deleteFromCart: (id: string | number) => void;
  countProducts: () => number;
  totalPrice: () => number;
  setQuantity: (id: string | number, quantity: string | number) => void;
}

export const useCartStore = create<Store>()(
  persist(
    (set, get) => ({
      cart: [],

      addToCart: (product) => {
        const cart = get().cart;
        const index = cart.findIndex((item) => item.product.id === product.id);

        if (index !== -1) {
          // Product already in cart, increase quantity
          const updatedCart = [...cart];
          updatedCart[index] = {
            ...updatedCart[index],
            quantity: updatedCart[index].quantity + 1,
          };
          set({ cart: updatedCart });
        } else {
          // New product, add with quantity 1
          set({ cart: [...cart, { product, quantity: 1 }] });
        }
      },

      deleteFromCart: (id) => {
        set({
          cart: get().cart.filter((item) => item.product.id !== id),
        });
      },

      resetCart: () => set({ cart: [] }),

      countProducts: () =>
        get().cart.reduce((total, item) => total + item.quantity, 0),

      totalPrice: () =>
        get().cart.reduce(
          (total, item) => total + item.quantity * +item.product.price,
          0
        ),
      setQuantity: (id, quantity) => {
        const newCart = get().cart.map((item) => {
          return item.product.id == id
            ? { ...item, quantity: +quantity }
            : item;
        });
        set({ cart: newCart });
      },
    }),
    {
      name: "cart",
    }
  )
);
