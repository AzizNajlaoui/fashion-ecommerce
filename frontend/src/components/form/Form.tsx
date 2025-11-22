import { useState } from "react";
import PersonalInfo from "./PersonalInfo";
import Adress from "./Adress";
import Delivery from "./Delivery";
import FormItem from "./FormItem";
import Payement from "./Payement";

export default function Form() {
  const [inputs, setInputs] = useState();
  const [step, setStep] = useState(1);
  return (
    <form
      onSubmit={(e) => e.preventDefault()}
      className="flex-1 flex flex-col gap-2"
    >
      <FormItem title="personal info">
        {step == 1 && <PersonalInfo setStep={setStep} />}
      </FormItem>

      <FormItem title="adress">
        {step == 2 && <Adress setStep={setStep} />}
      </FormItem>

      <FormItem title="delivery method">
        {step == 3 && <Delivery setStep={setStep} />}
      </FormItem>

      <FormItem title="payement">
        {step == 4 && <Payement setStep={setStep} />}
      </FormItem>
    </form>
  );
}
