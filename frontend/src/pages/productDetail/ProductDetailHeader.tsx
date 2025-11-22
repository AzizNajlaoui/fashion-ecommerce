import { Button } from "@/components/ui/button";
import useProductsById from "@/hooks/useProductsById";
import { cn } from "@/lib/utils";
import { useCartStore } from "@/store/useCartStore";
import { useToasterStore } from "@/store/useToasterStore";
import { ShoppingCartIcon } from "lucide-react";

interface Props {
  id?: string;
}

export default function ProductDetailHeader({ id }: Props) {
  const { data: product } = useProductsById(id);
  const addToCart = useCartStore((state) => state.addToCart);
  const openToaster = useToasterStore((state) => state.openToaster);
  const inStock = Number(product.quantity) > 0;

  return (
    <header className="flex flex-wrap gap-4 justify-between items-center p-4 sm:p-10 border-dashed border-2">
      <div className="flex flex-col gap-2">
        <h1 className="uppercase text-4xl">{product.name}</h1>
        <p
          className={cn(
            "text-center w-fit text-sm font-mono px-4 py-2 rounded-full",
            inStock ? "bg-[#152011] text-[#8AF265]" : "bg-red-600 text-white"
          )}
        >
          {inStock ? "In Stock" : "Out of Stock"}
        </p>
      </div>
      <Button
        variant="ghost"
        size="lg"
        onClick={() => {
          addToCart(product);
          openToaster("Item added successfully");
        }}
      >
        <ShoppingCartIcon className="mr-2" />
        Add To Cart
      </Button>
    </header>
  );
}
