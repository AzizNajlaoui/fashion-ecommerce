import { Link } from "react-router";
import { Button } from "./ui/button";
import { ShoppingCartIcon, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface SideBarProps {
  openSidebar: boolean;
  setOpenSideBar: (value: boolean) => void;
}

export function Sidebar({ openSidebar, setOpenSideBar }: SideBarProps) {
  return (
    <AnimatePresence>
      {openSidebar && (
        <>
          {/* Overlay */}
          <motion.div
            className="fixed inset-0 z-40 bg-neutral-800"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />

          {/* Sidebar content */}
          <motion.main
            className="fixed inset-0 z-50 flex flex-col gap-4 items-center justify-center bg-black/60"
            initial={{ x: "100vw", opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: "100vw", opacity: 0 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
          >
            <button
              onClick={() => setOpenSideBar(false)}
              className="absolute top-0 right-0 m-4 cursor-pointer text-3xl p-2 bg-neutral-800 rounded"
            >
              <X className="text-3xl text-red-400" />
            </button>

            <Link to="/">
              <Button
                onClick={() => setOpenSideBar(false)}
                className="px-12"
                variant="ghost"
                size="lg"
              >
                Home
              </Button>
            </Link>

            <Link to="/products">
              <Button
                onClick={() => setOpenSideBar(false)}
                className="px-8"
                variant="ghost"
                size="lg"
              >
                Products
              </Button>
            </Link>

            <nav className="flex gap-2 items-center">
              <Link to="/cart">
                <Button
                  onClick={() => setOpenSideBar(false)}
                  variant="outline"
                  size="icon"
                >
                  <ShoppingCartIcon fill="white" />
                </Button>
              </Link>

              <Link to="/contact">
                <Button
                  onClick={() => setOpenSideBar(false)}
                  variant="secondary"
                >
                  Contact
                </Button>
              </Link>
            </nav>
          </motion.main>
        </>
      )}
    </AnimatePresence>
  );
}
