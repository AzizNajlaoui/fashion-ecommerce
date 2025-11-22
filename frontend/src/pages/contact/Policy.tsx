import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { PolicyCards, type PolicyCardType } from "@/staticData/PolicyData";
import { ArrowUpRight } from "lucide-react";

export default function Policy() {
  return (
    <section className="mt-10">
      <div className="flex flex-col px-6 py-8 gap-4 md:flex-row md:justify-between md:items-center border-dashed border-2">
        <h3 className="text-2xl uppercase">return Policy</h3>
        <Button variant={"ghost"}>
          Read return Policy
          <ArrowUpRight />
        </Button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 border-l-2">
        {PolicyCards.map((card, index) => {
          return (
            <PolicyItem
              key={index}
              data={card}
              className="border-b-2  border-r-2"
            />
          );
        })}
      </div>
    </section>
  );
}

export function PolicyItem({
  data,
  className,
}: {
  data: PolicyCardType;
  className: string;
}) {
  return (
    <section
      className={cn("flex items-center gap-4 p-8 border-dashed", className)}
    >
      <div className="p-2 rounded-full bg-gray-800/60 border-2">
        <img src={data.icon} className="min-w-11" width={40} />
      </div>
      <div className="flex flex-col gap-1">
        <h4 className="text-2xl uppercase">{data.title}</h4>
        <p className="text-neutral-400">{data.text}</p>
      </div>
    </section>
  );
}
