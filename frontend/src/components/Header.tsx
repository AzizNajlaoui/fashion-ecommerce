import { Link } from "react-router";
import { Button } from "./ui/button";
import { AlignRight, ShoppingCartIcon } from "lucide-react";
import logo from "../images/logo.png";
import { useState } from "react";
import { Sidebar } from "./Sidebar";
import { useCartStore } from "@/store/useCartStore";
export default function Header() {
  const [openSidebar, setOpenSideBar] = useState(false);
  const { countProducts } = useCartStore();
  return (
    <div className="border-dashed border-b-3">
      <header className="container mx-auto flex justify-between items-center px-2 py-4">
        <nav className="hidden sm:flex gap-2 items-center">
          <Link to="/">
            <Button variant="ghost" size={"lg"}>
              home
            </Button>
          </Link>
          <Link to="/products">
            <Button variant="ghost" size={"lg"}>
              Products
            </Button>
          </Link>
        </nav>

        <figcaption>
          <Link to="/">
            <img src={logo} alt="fashion" />
          </Link>
        </figcaption>

        <nav className="hidden sm:flex gap-2 items-center">
          <Link to="/cart" className="relative">
            <div className="bg-red-400 absolute w-6 h-6 flex items-center justify-center rounded-full -top-3 -right-2">
              <p>{countProducts()}</p>
            </div>
            <Button variant="outline" size="icon">
              <ShoppingCartIcon fill="white" />
            </Button>
          </Link>

          <Link to="/contact">
            <Button variant="secondary">Contact</Button>
          </Link>
        </nav>
        {/*--small screen--*/}
        <button
          className="sm:hidden bg-secondary p-2 rounded-[8px] text-background"
          onClick={() => setOpenSideBar(true)}
        >
          <AlignRight />
        </button>
        <Sidebar openSidebar={openSidebar} setOpenSideBar={setOpenSideBar} />
      </header>
    </div>
  );
}
