import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import useProductsById from "@/hooks/useProductsById";

interface Props {
  id?: string;
}
export function ProductImagesCarousel({ id }: Props) {
  const { data: product } = useProductsById(id);
  return (
    <Carousel className="p-6 max-w-96 w-full">
      <CarouselContent>
        {product.images.map((img, idx) => (
          <CarouselItem key={idx} className="flex items-center">
            <img
              src={img}
              alt={`Product ${idx}`}
              className="w-full object-cover rounded-lg"
            />
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious />
      <CarouselNext />
    </Carousel>
  );
}
