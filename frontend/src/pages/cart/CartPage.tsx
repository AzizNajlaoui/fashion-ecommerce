import { useCartStore } from "@/store/useCartStore";

import { Link } from "react-router";
import CartItem from "@/pages/cart/CartItem";
import Form from "@/components/form/Form";
export default function CartPage() {
  const cart = useCartStore((state) => state.cart);

  const items = cart.map((item) => {
    return <CartItem key={item.product.id} item={item} />;
  });
  const noItems = (
    <div className="text-2xl flex justify-center flex-col items-center md:flex-row w-full h-full pt-20">
      <p>add products to your cart </p>
      <Link to="/products" className="pl-2 underline text-secondary">
        return to products page
      </Link>
    </div>
  );
  return (
    <main className="container mx-auto px-4 mt-10">
      <div className="border-dashed border-2 p-4 min-h-64">
        <h1 className="font-mono text-3xl underline">Shopping cart :</h1>
        <section className="flex   gap-4 flex-col md:flex-row">
          <div className="flex flex-col gap-2">
            {items.length == 0 ? noItems : items}
          </div>
          <Form />
        </section>
      </div>
    </main>
  );
}
