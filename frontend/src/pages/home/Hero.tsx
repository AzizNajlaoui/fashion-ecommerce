import heroImg from "@/images/heroImg.svg";
import { Link } from "react-router";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { HeroGrid } from "./HeroGrid";
export default function Hero() {
  return (
    <main className="container mx-auto px-4 mt-10">
      <div className="relative h-80 md:h-96 lg:h-auto">
        <img
          src={heroImg}
          className="rounded-2xl object-cover h-full"
          alt="Hero Background"
        />

        <div className="absolute bottom-0 left-1/2 translate-y-1/2 -translate-x-1/2 z-10 rounded-[8px] bg-neutral-950 px-2 py-2">
          <Link to="/products">
            <Button
              variant={"ghost"}
              className="relative z-20 bg-neutral-800 hover:bg-neutral-900"
              size={"lg"}
            >
              Shop now <ArrowUpRight />
            </Button>
          </Link>
        </div>
      </div>

      <div className="mt-10">
        <HeroGrid />
      </div>
    </main>
  );
}
