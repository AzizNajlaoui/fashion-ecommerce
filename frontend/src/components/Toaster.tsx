import { useToasterStore } from "@/store/useToasterStore";
import { CircleCheckBig } from "lucide-react";
import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
export default function Toaster() {
  const toaster = useToasterStore((state) => state.toaster);
  const closeToaster = useToasterStore((state) => state.closeToaster);
  useEffect(() => {
    if (toaster.isOpen) {
      const timer = setTimeout(() => closeToaster(), 3000);
      return () => clearTimeout(timer);
    }
  }, [toaster, closeToaster]);

  if (toaster.isOpen == false) return;
  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 30 }}
        transition={{ type: "spring", stiffness: 300, damping: 30 }}
        className=" rounded-full p-2 gap-2 bg-neutral-900 flex fixed bottom-0 right-0 m-4 z-20 font-mono"
      >
        <CircleCheckBig stroke="#8AF265" />
        {toaster.text}
      </motion.div>
    </AnimatePresence>
  );
}
