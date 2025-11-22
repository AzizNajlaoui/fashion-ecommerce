import api from "./axios";
import { type Product, type Filters } from "@/ts/types";
export async function getProducts(filters?: Filters) {
  const { data } = await api.get("/products", { params: filters });
  return data;
}

export async function getProductsById(id?: string) {
  const { data }: { data: Product } = await api.get(`/products/${id}`);
  return data;
}
