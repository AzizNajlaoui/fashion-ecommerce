import { ArrowUpLeft } from "lucide-react";
import { Button } from "./ui/button";

export default function CTA() {
  return (
    <div className="container mx-auto px-4 mt-10">
      <div className="flex flex-col md:flex-row justify-between items-center p-12  lg:p-24 rounded-3xl  bg-secondary">
        <div className="flex flex-col gap-4">
          <h1 className="text-neutral-800 font-semibold text-4xl lg:text-5xl  uppercase">
            elevate your wardrobe
          </h1>
          <p className="flex text-neutral-800 max-w-[80ch]">
            Don't miss out – experience the epitome of fashion by clicking 'Buy
            Now' and embrace a world of chic elegance delivered to your
            doorstep. Your style journey begins here.
          </p>
        </div>

        <Button
          size={"lg"}
          className="mt-2 w-full md:w-auto bg-neutral-900 text-neutral-100 hover:bg-neutral-600 p-4"
        >
          Shop Now <ArrowUpLeft />
        </Button>
      </div>
    </div>
  );
}
