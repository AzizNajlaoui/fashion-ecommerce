import type { Product } from "@/ts/types";
import { Button } from "./ui/button";
import { Link } from "react-router";
import { ShoppingCartIcon } from "lucide-react";
import { useToasterStore } from "@/store/useToasterStore";
import { useCartStore } from "@/store/useCartStore";

interface Props {
  product: Product;
}
export default function ProductCard({ product }: Props) {
  const openToaster = useToasterStore((state) => state.openToaster);
  const addToCart = useCartStore((state) => state.addToCart);

  return (
    <main className="font-mono flex flex-col p-2 border-dashed border-2 border-border">
      <Link to={`/products/${product.id}`}>
        <figure className="mb-4 w-full h-96 overflow-clip">
          <img
            src={product.images[0]}
            alt={product.name}
            className=" object-cover h-full w-full "
          />
        </figure>
      </Link>

      <div className="flex justify-between items-center gap-2 flex-wrap pb-4">
        <p className="bg-[#191919] text-[#9F9F9F] px-4 py-2 rounded-full">
          {product.category}
        </p>
        <Button
          onClick={() => {
            openToaster(`item added succsefuly`);
            addToCart(product);
          }}
          variant="ghost"
          size={"lg"}
        >
          <ShoppingCartIcon fill="white" /> add to cart
        </Button>
      </div>
      <Link to={`/products/${product.id}`}>
        <h4 className="text-2xl hover:text-gray-400 transition duration-75">
          {product.name}
        </h4>
      </Link>
      <div className="flex justify-between flex-wrap pt-2">
        <p>
          gender:<span className="text-[#9F9F9F]">{product.gender}</span>
        </p>
        <p>
          price:<span className="text-[#9F9F9F]">{product.price}</span>
        </p>
      </div>
    </main>
  );
}
