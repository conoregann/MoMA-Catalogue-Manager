"use client";

import { motion } from "framer-motion";
import { X } from "lucide-react";

export default function MobileFilterDrawer({ children, onClose }) {
  return (
    <motion.div
      className="fixed inset-0 z-40 bg-neutral-950/40 backdrop-blur-sm lg:hidden"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <motion.div
        initial={{ y: "100%" }}
        animate={{ y: 0 }}
        exit={{ y: "100%" }}
        transition={{ type: "spring", damping: 28, stiffness: 280 }}
        className="absolute inset-x-0 bottom-0 max-h-[88vh] overflow-y-auto bg-white p-4"
      >
        <div className="mb-3 flex items-center justify-between">
          <h2 className="font-semibold">Refine Catalogue</h2>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-11 w-11 items-center justify-center border border-neutral-300"
            aria-label="Close filters"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
        {children}
      </motion.div>
    </motion.div>
  );
}
