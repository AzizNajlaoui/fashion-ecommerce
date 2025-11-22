import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Filters } from "@/ts/types";

type Store = {
  filters: Filters;
  setFilterField: <K extends keyof Filters>(
    field: K,
    value: Filters[K]
  ) => void;
  resetFilters: () => void;
};

export const useFilterStore = create<Store>()(
  persist(
    function (set) {
      return {
        filters: {},
        setFilterField: (field, value) =>
          set((state) => {
            return {
              filters: { ...state.filters, [field]: value },
            };
          }),

        resetFilters: () => set({ filters: {} }),
      };
    },
    {
      name: "filters",
    }
  )
);
