import { useSuspenseQuery } from "@tanstack/react-query";
import { getProducts } from "@/api/api";
import type { Filters } from "@/ts/types";
export default function useProducts(filters?: Filters) {
  const query = useSuspenseQuery({
    queryKey: ["products", filters],
    queryFn: () => getProducts(filters),
  });

  return query;
}
