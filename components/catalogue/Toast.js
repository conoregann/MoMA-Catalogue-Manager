"use client";

import { motion } from "framer-motion";

export default function Toast({ message }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 20 }}
      className="fixed bottom-5 left-1/2 z-50 min-h-11 -translate-x-1/2 bg-neutral-950 px-5 py-3 text-sm font-semibold text-white shadow-lg"
    >
      {message}
    </motion.div>
  );
}
