"use client";

import { motion } from "framer-motion";

export function Progress({ current, total }: { current: number; total: number }) {
  return (
    <div className="fixed top-8 left-1/2 -translate-x-1/2 z-30 flex items-center gap-2.5">
      {Array.from({ length: total }).map((_, i) => (
        <motion.div
          key={i}
          initial={false}
          animate={{
            width: i === current ? 36 : 8,
            opacity: i <= current ? 1 : 0.3,
          }}
          transition={{ type: "spring", stiffness: 280, damping: 30 }}
          className="h-[3px] rounded-full bg-bone"
        />
      ))}
    </div>
  );
}
