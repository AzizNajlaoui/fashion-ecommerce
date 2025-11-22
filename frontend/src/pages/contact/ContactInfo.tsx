import { Button } from "@/components/ui/button";
import ilustration from "@/images/ilustrations/ilustration2.svg";
import { InfoItems, type InfoItem } from "@/staticData/ContactInfoData";
export default function ContactInfo() {
  return (
    <main className="mt-10">
      <header className="flex justify-between items-center border-dashed border-2 p-8">
        <div className="flex flex-col gap-2">
          <h1 className="text-3xl uppercase">
            Your Partner in Every Step of Your Fashion Journey.
          </h1>
          <p className="text-neutral-400">
            24/7 Assistance for Seamless Shopping and Unmatched Customer
            Satisfaction.
          </p>
        </div>

        <img src={ilustration} className="hidden md:block w-36" />
      </header>
      <h2 className="border-dashed border-2 px-4 py-6">CONTACT INFORMATIONS</h2>

      <div className="grid grid-cols-1 md:grid-cols-3 border-dashed border-2">
        {InfoItems.map((item) => {
          return <Info key={item.title} info={item} />;
        })}
      </div>
    </main>
  );
}

export function Info({ info }: { info: InfoItem }) {
  return (
    <section className="relative flex flex-col p-8 items-center border-dashed border-2 flex-1">
      <img src={info.SVG} className="absolute top-0 right-0 -z-1 w-[150px]" />
      <img src={info.icon} width={50} />
      <h4 className="text-neutral-400">{info.title}</h4>
      <Button variant={"ghost"}>{info.text}</Button>
    </section>
  );
}
