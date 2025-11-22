import { useCartStore, type CartItem } from "@/store/useCartStore";
import { useToasterStore } from "@/store/useToasterStore";
import { TrashIcon } from "lucide-react";
import { Link } from "react-router";
interface Props {
  item: CartItem;
}
export default function CartItem({ item }: Props) {
  const setQuantity = useCartStore((state) => state.setQuantity);
  const deleteFromCart = useCartStore((state) => state.deleteFromCart);
  const openToaster = useToasterStore((state) => state.openToaster);
  return (
    <div
      className="p-4 flex flex-col md:flex-row items-center gap-2 border-dashed border-2 mt-4"
      key={item.product.id}
    >
      <Link to={`/products/${item.product.id}`}>
        <img
          src={item.product.images[0]}
          alt="item.product.name"
          className="w-32"
        />
      </Link>
      <div className="flex justify-between items-center w-full ">
        <div className="flex flex-col ">
          <Link to={`/products/${item.product.id}`}>
            <h3 className="text-2xl hover:text-gray-400">
              {item.product.name}
            </h3>
          </Link>
          <p className="text-gray-400 text-xl">price : {item.product.price}</p>
          <div className="flex gap-2">
            <p>quantity :</p>
            <input
              min={1}
              type="number"
              className="border-2 w-12 flex text-center"
              value={item.quantity}
              onChange={(e) => setQuantity(item.product.id, e.target.value)}
            />
          </div>
        </div>
        <div
          className="px-4"
          onClick={() => {
            deleteFromCart(item.product.id);
            openToaster("item deleted succesfully");
          }}
        >
          <TrashIcon fill="white" />
        </div>
      </div>
    </div>
  );
}
