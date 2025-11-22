import { Button } from "@/components/ui/button";
import useProductsById from "@/hooks/useProductsById";
import { useCartStore } from "@/store/useCartStore";
import { useToasterStore } from "@/store/useToasterStore";
import { ShoppingCartIcon, Star } from "lucide-react";

interface Props {
  id?: string;
}
export default function ProductDetailInfo({ id }: Props) {
  const { data: product } = useProductsById(id);
  const addToCart = useCartStore((state) => state.addToCart);
  const openToaster = useToasterStore((state) => state.openToaster);

  return (
    <section className="flex flex-col gap-4 flex-1">
      {/* Price */}
      <div className="p-4 border-dashed border-2 flex flex-col gap-2">
        <p className="px-2">Price:</p>
        <div className="flex justify-between items-center px-2">
          <h1 className="text-2xl font-semibold">${product.price}</h1>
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
        </div>
      </div>

      {/* Sizes */}
      <div className="p-4 border-dashed border-2">
        <p className="pb-2 font-medium">Available Sizes:</p>
        <div className="flex flex-wrap gap-4">
          {product.sizes
            .filter((item) => item.available)
            .map((item) => (
              <div
                key={item.size}
                className="px-6 py-2 bg-neutral-800 text-neutral-100 rounded-full"
              >
                {item.size}
              </div>
            ))}
        </div>
      </div>

      {/* Ratings */}
      <div className="p-4 border-dashed border-2">
        <h1 className="text-lg font-medium mb-2">Ratings & Reviews</h1>
        <div className="flex items-center gap-4">
          <span className="text-3xl">{product.rating}</span>
          {[1, 2, 3, 4, 5].map((n) => (
            <Star key={n} fill={"yellow"} className="text-yellow-400" />
          ))}
        </div>
      </div>

      <div className="p-4 border-dashed border-2">
        <h1 className="text-lg font-medium mb-2">Description : </h1>
        <p>
          Lorem ipsum, dolor sit amet consectetur adipisicing elit. Nihil quasi
          harum numquam, accusamus nemo odit, pariatur laudantium dolor deleniti
          voluptates enim in accusantium nesciunt dolores vitae odio quo.
          Tenetur, beatae!
        </p>
      </div>
    </section>
  );
}
