import { Button } from "../ui/button";
interface Props {}
export default function Adress({ setStep }: Props) {
  return (
    <main className="flex flex-col gap-2 p-4">
      <p className="text-xl p-2 text-neutral-400">
        this adresse will be used as personal adress and a facturation adress
      </p>

      <div className="flex flex-col gap-1">
        <label className="text-neutral-300">firstName</label>
        <input
          type="text"
          className="h-10 p-4 border-2 border-dashed focus:outline-0"
        />
      </div>

      <div className="flex flex-col gap-2 p-1">
        <label className="text-neutral-300">lastName</label>
        <input
          type="text"
          className="h-10 p-4 border-2 border-dashed focus:outline-0"
        />
      </div>

      <div className="flex flex-col gap-2 p-1">
        <label className="text-neutral-300">comapany</label>
        <input
          type="text"
          className="h-10 p-4 border-2 border-dashed focus:outline-0"
        />
      </div>

      <div className="flex flex-col gap-1">
        <label className="text-neutral-300">adress</label>
        <input
          type="text"
          className="h-10 p-4 border-2 border-dashed focus:outline-0"
        />
      </div>

      <div className="flex flex-col gap-1">
        <label className="text-neutral-300">Postal Code</label>
        <input
          type="text"
          className="h-10 p-4 border-2 border-dashed focus:outline-0"
        />
      </div>

      <div className="flex flex-col gap-1">
        <label className="text-neutral-300">city</label>
        <input
          type="text"
          className="h-10 p-4 border-2 border-dashed focus:outline-0"
        />
      </div>

      <div className="flex flex-col gap-1">
        <label className="text-neutral-300">phone number</label>
        <input
          type="text"
          className="h-10 p-4 border-2 border-dashed focus:outline-0"
        />
      </div>

      <Button
        onClick={() => setStep((prev) => prev + 1)}
        variant={"ghost"}
        size={"lg"}
        className="self-end"
      >
        Continue
      </Button>
    </main>
  );
}
