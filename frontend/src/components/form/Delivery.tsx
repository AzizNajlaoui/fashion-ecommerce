import { useState } from "react";
import { Button } from "../ui/button";
import masterCard from "@/images/creditCards/masterCard.png";
import stripe from "@/images/creditCards/stripe.svg";
import visa from "@/images/creditCards/visa.svg";
export default function Delivery({ setStep }) {
  const [checkedRadio, setChekedRadio] = useState(0);
  return (
    <main className="flex flex-col p-4">
      <div className="flex gap-4 items-center p-4 border-dashed border-b-2">
        <button
          onClick={() => setChekedRadio(1)}
          className="flex items-center justify-center w-5 h-5 bg-neutral-600 rounded-full"
        >
          {checkedRadio == 1 && (
            <div className="h-3 w-3 bg-neutral-900 rounded-full"></div>
          )}
        </button>
        <div>
          <h1>pay in the magasin - new York </h1>
          <p>123 West 45th Street, New York, NY 10036</p>
        </div>
      </div>

      <div className="flex gap-4 items-center p-4 border-dashed border-b-2">
        <button
          onClick={() => setChekedRadio(2)}
          className="flex items-center justify-center w-5 h-5 bg-neutral-600 rounded-full"
        >
          {checkedRadio == 2 && (
            <div className="h-3 w-3 bg-neutral-900 rounded-full"></div>
          )}
        </button>
        <div>
          <h1>transporter - new York </h1>
          <p>pay on delivery {"(free delivery for purchase over 300$)"}</p>
        </div>
      </div>
      <div className="bg-secondary flex gap-4 items-center p-4 border-dashed border-b-2">
        <button
          onClick={() => setChekedRadio(3)}
          className="flex items-center justify-center w-5 h-5 bg-neutral-600 rounded-full"
        >
          {checkedRadio == 3 && (
            <div className="h-3 w-3 bg-neutral-900 rounded-full"></div>
          )}
        </button>
        <div>
          <div className="flex gap-2 flex-wrap items-center">
            <h1 className="text-neutral-950 uppercase font-mono font-bold">
              pay with a card :
            </h1>
            <img src={stripe} alt="stripe" className="w-16" />
            <img src={visa} alt="visa" className="w-16" />
          </div>
        </div>
      </div>

      <Button
        variant={"ghost"}
        className="self-end mt-5"
        onClick={() => setStep((prev) => prev + 1)}
      >
        continue
      </Button>
    </main>
  );
}
