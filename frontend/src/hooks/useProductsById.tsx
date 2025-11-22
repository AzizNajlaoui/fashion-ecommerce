import { getProductsById } from "@/api/api";
import { useSuspenseQuery } from "@tanstack/react-query";

export default function useProductsById(id?: string) {
  const query = useSuspenseQuery({
    queryKey: ["product", id],
    queryFn: () => getProductsById(id),
  });
  return query;
}
