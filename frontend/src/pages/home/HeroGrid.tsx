interface HeroGridItem {
  title: string;
  description: string;
}
const heroGridItems: HeroGridItem[] = [
  { title: "1,500 +", description: "fashion project" },
  { title: "50 +", description: "New arrivals every month." },
  { title: "30%", description: "OFF on select items.." },
  { title: "95%", description: "Customer Satisfaction Rate" },
];
export function HeroGrid() {
  return (
    <main className="flex flex-col  lg:flex-row">
      <section className="flex flex-col gap-2 border-dashed border-2 p-4 flex-1">
        <h1 className="text-3xl uppercase text-balance md:max-w-[20ch] ">
          Elevate Your Style with StyleLoom
        </h1>
        <p className="text-neutral-400 md:max-w-[60ch] ">
          Explore a world of fashion at StyleLoom, where trends meet
          affordability. Immerse yourself in the latest styles and seize
          exclusive promotions.
        </p>
      </section>

      <section className="grid grid-cols-2 flex-1">
        {heroGridItems.map(({ title, description }) => (
          <div
            key={description}
            className="flex flex-col gap-2 p-4 border-dashed border-2"
          >
            <h1 className="text-3xl">{title}</h1>
            <p className="text-neutral-400">{description}</p>
          </div>
        ))}
      </section>
    </main>
  );
}
