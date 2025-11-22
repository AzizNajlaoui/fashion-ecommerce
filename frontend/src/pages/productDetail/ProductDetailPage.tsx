import { useParams } from "react-router";

import { ProductImagesCarousel } from "./ProductImagesCarousel";
import ProductDetailHeader from "./ProductDetailHeader";
import ProductDetailInfo from "./ProductDetailInfo";

export default function ProductDetailPage() {
  const { id } = useParams();

  return (
    <main className="container mx-auto px-4 mt-10">
      <ProductDetailHeader id={id} />
      <div className="flex flex-col lg:flex-row gap-6 mt-6">
        <div className="border-2 border-dashed flex justify-center">
          <ProductImagesCarousel id={id} />
        </div>
        <ProductDetailInfo id={id} />
      </div>
    </main>
  );
}
