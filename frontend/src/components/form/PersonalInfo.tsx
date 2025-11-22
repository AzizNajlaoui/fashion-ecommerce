import { Link } from "react-router";
import { Button } from "../ui/button";
import { useState } from "react";

interface Props {
  setStep: (step: number) => void;
}

export default function PersonalInfo({ setStep }: Props) {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <form
      className="flex flex-col gap-4 p-4"
      onSubmit={(e) => {
        e.preventDefault();
        setStep(2);
      }}
    >
      <nav className="flex gap-2">
        <Link to="/">
          <Button variant="ghost">Already client? Connect {">>"}</Button>
        </Link>
        <Link to="/">
          <Button variant="secondary">
            New client? Create an account {">>"}
          </Button>
        </Link>
      </nav>

      <fieldset className="flex flex-col gap-2">
        <label htmlFor="email">E-mail:</label>
        <input
          id="email"
          type="email"
          className="p-2 w-full bg-neutral-900 border-dashed border-2 focus:outline-0"
          required
        />
      </fieldset>

      <fieldset className="flex flex-col gap-2">
        <label className="text-base">Password:</label>
        <div className="flex items-center h-12">
          <input
            type={showPassword ? "text" : "password"}
            className="p-2 h-full flex-1 bg-neutral-900 border-dashed border-r-0 border-y-2 border-l-2 focus:outline-0"
            required
          />
          <Button
            type="button"
            variant="secondary"
            className="h-full rounded-none"
            onClick={() => setShowPassword((prev) => !prev)}
          >
            {showPassword ? "Hide" : "Show"} password
          </Button>
        </div>

        <Link
          to={"/"}
          className="underline text-secondary cursor-pointer hover:text-neutral-500"
        >
          forget password ?
        </Link>
      </fieldset>

      <footer className="self-end ">
        <Button
          onClick={() => setStep((prev) => prev + 1)}
          type="submit"
          variant="ghost"
        >
          Continuer
        </Button>
      </footer>
    </form>
  );
}
