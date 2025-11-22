export type Category = "bags" | "coats" | "hats" | "costumes" | "shoes";

export type Gender = "mens" | "womens" | "kids" | "";

export interface Filters {
  category?: Category;
  gender?: Gender;
}

interface Review {
  user: string;
  comment: string;
  rating: string | number;
}
interface Material {
  description: string;
  image: string;
}
interface Size {
  size: string;
  available: boolean;
}
interface Color {
  color: string;
  available: boolean;
}
export interface Product {
  id: string | number;
  category: string;
  gender: string;
  images: string[];
  price: string | number;
  quantity: string | number;
  name: "string";
  rating: string | number;
  reviews: Review[];
  material: Material;
  sizes: Size[];
  colors: Color[];
}
