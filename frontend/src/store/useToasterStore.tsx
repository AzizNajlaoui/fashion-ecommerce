import { create } from "zustand";

interface Store {
  toaster: Toaster;
  openToaster: (text: string) => void;
  closeToaster: () => void;
}
interface Toaster {
  text: string;
  isOpen: boolean;
}
export const useToasterStore = create<Store>((set, get) => {
  return {
    toaster: {
      text: "",
      isOpen: false,
    },
    openToaster: (text) =>
      set({ toaster: { ...get().toaster, isOpen: true, text: text } }),
    closeToaster: () => set({ toaster: { ...get().toaster, isOpen: false } }),
  };
});
