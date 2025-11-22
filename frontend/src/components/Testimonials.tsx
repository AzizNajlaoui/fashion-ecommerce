import { ArrowBigDown, ArrowBigUp, Star, TwitterIcon } from "lucide-react";
import illustration2 from "../images/ilustrations/ilustration2.svg";
import {
  testimonialsData,
  type Testimonial,
} from "@/staticData/testimonialdata";
import useSlice from "@/hooks/useSlice";
import useIsSmallScreen from "@/hooks/useIsSmallScreen";
import { Button } from "./ui/button";

export default function Testimonials() {
  const isSmall = useIsSmallScreen();
  const { isExpanded, toggleVisibleCount, visibleCount } = useSlice(
    testimonialsData,
    isSmall,
    3
  );

  return (
    <main className="mt-10 container mx-auto px-4">
      <Header />
      <TestimonialGrid data={testimonialsData.slice(0, visibleCount)} />
      {isSmall && (
        <ToggleButton isExpanded={isExpanded} toggle={toggleVisibleCount} />
      )}
    </main>
  );
}

function Header() {
  return (
    <header className="relative flex flex-col md:flex-row md:justify-between md:items-center border-dashed border-2 p-8">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl md:text-5xl md:max-w-[30ch] uppercase">
          The StyleLoom Testimonial Collection.
        </h1>
        <p className="text-neutral-400">
          At StyleLoom, our customers are the heartbeat of our brand.
        </p>
      </div>
      <img
        className="hidden lg:absolute w-56 top-0 right-0 "
        src={illustration2}
        alt="illustration"
      />
    </header>
  );
}

function TestimonialGrid({ data }: { data: Testimonial[] }) {
  return (
    <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-dashed border-2">
      {data.map((item, index) => (
        <TestimonialCard key={index} testimonial={item} />
      ))}
    </section>
  );
}

function TestimonialCard({ testimonial }: { testimonial: Testimonial }) {
  return (
    <div className="p-8 md:p-4 flex flex-col gap-4 border-dashed border-b-2 border-x-1">
      <div className="flex justify-between items-center">
        <div className="flex gap-4 items-center">
          <img
            src={testimonial.img}
            width={55}
            alt={`${testimonial.title}'s avatar`}
          />
          <div>
            <h3>{testimonial.title}</h3>
            <p className="text-neutral-400">{testimonial.location}</p>
          </div>
        </div>
        <TwitterIcon fill="#ae9b84" />
      </div>

      <div className="flex">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star key={i} fill="yellow" stroke="yellow" />
        ))}
      </div>

      <p className="text-neutral-400">{testimonial.text}</p>
    </div>
  );
}

function ToggleButton({
  isExpanded,
  toggle,
}: {
  isExpanded: boolean;
  toggle: () => void;
}) {
  return (
    <Button
      variant="ghost"
      size="lg"
      className="border-t-0 w-full"
      onClick={toggle}
    >
      {isExpanded ? (
        <>
          Show Less <ArrowBigUp />
        </>
      ) : (
        <>
          Show More <ArrowBigDown />
        </>
      )}
    </Button>
  );
}
