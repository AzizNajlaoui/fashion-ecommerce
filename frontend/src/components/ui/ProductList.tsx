import { useFilterStore } from "@/store/useFiltersStore";
import GenderFilter from "../GenderFilter";
import useProducts from "@/hooks/useProducts";
import ProductCard from "../ProductCard";
import type { Product } from "@/ts/types";
import ilustration from "@/images/ilustrations/ilustration3.svg";
export default function ProductList() {
  const filters = useFilterStore((state) => state.filters);
  const { data: products, isError, error, isLoading } = useProducts(filters);
  if (isError) {
    console.log(error);
    return <p> there is an error</p>;
  }
  if (isLoading) return <p>loading...</p>;

  const productsList = products.map((product: Product) => {
    return <ProductCard key={product.id} product={product} />;
  });

  return (
    <div className="container mx-auto px-2 mt-10">
      <div className="py-4 md:py-0 flex justify-between items-center border-dashed border-border border-2  pl-8">
        <div className="flex flex-col gap-2">
          <h1 className="text-balance text-4xl lg:text-6xl">
            Elevate Your Style with Our Latest Collection
          </h1>
          <p className="text-neutral-400">
            Each piece is crafted to enhance your fashion statement.
          </p>
          <GenderFilter />
        </div>

        <img className="hidden md:block" src={ilustration} alt="design" />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3">
        {productsList}
      </div>
    </div>
  );
}
