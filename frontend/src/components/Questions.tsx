import illustration from "@/images/ilustrations/ilustration.svg";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { questionData } from "@/staticData/QuestionsData";
import useSlice from "@/hooks/useSlice";
import { Button } from "./ui/button";
import { ArrowBigDown, ArrowBigUp } from "lucide-react";
export default function Questions() {
  const { isExpanded, toggleVisibleCount, visibleCount } = useSlice(
    questionData,
    true,
    3
  );
  return (
    <main className="container mx-auto p-4 mt-10">
      <Header />

      <Accordion
        type="single"
        collapsible
        className="border-dashed border-2 pt-2 px-4 w-full"
        defaultValue="item-1"
      >
        {questionData.slice(0, visibleCount).map((data) => {
          return (
            <AccordionItem
              key={data.question}
              value={data.question}
              className="border-dashed"
            >
              <AccordionTrigger className="uppercase">
                {data.question}
              </AccordionTrigger>
              <AccordionContent className="text-neutral-400 flex flex-col gap-4 text-balance">
                <p>{data.answer}</p>
              </AccordionContent>
            </AccordionItem>
          );
        })}
      </Accordion>
      <Button
        onClick={toggleVisibleCount}
        variant={"ghost"}
        className="border-t-2 w-full"
      >
        {isExpanded ? <ArrowBigUp /> : <ArrowBigDown />}
      </Button>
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
        className="hidden lg:block w-46 absolute top-0 right-0"
        src={illustration}
        alt="illustration"
      />
    </header>
  );
}
