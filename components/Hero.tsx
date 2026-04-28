"use client";

import { motion } from "framer-motion";
import dynamic from "next/dynamic";
import { synth } from "@/lib/sound";

const BlobScene = dynamic(() => import("./Blob"), {
  ssr: false,
  loading: () => null,
});

const LETTERS = ["M", "U", "S", "E"];

export function Hero({ onStart }: { onStart: () => void }) {
  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, filter: "blur(10px)" }}
      transition={{ duration: 0.8 }}
      className="relative min-h-screen overflow-hidden flex flex-col"
    >
      {/* Top edge: small navigation strip */}
      <motion.div
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1, duration: 0.7 }}
        className="relative z-30 flex items-center justify-between px-6 md:px-10 pt-7"
      >
        <span className="text-[11px] uppercase tracking-[0.4em] text-bone/55">
          muse · est. 2026
        </span>
        <span className="text-[11px] uppercase tracking-[0.4em] text-bone/40 hidden sm:block">
          ai creative direction
        </span>
      </motion.div>

      {/* Massive wordmark, edge-to-edge */}
      <div className="relative z-10 px-[2vw] mt-12 md:mt-16">
        <div
          className="flex justify-between items-baseline leading-[0.78] font-serif italic tracking-[-0.05em] text-bone select-none"
          style={{ fontSize: "clamp(7rem, 22vw, 22rem)" }}
        >
          {LETTERS.map((c, i) => (
            <span
              key={i}
              className="overflow-hidden inline-block"
              aria-hidden="true"
            >
              <motion.span
                className="block"
                initial={{ y: "108%", opacity: 0 }}
                animate={{ y: "0%", opacity: 1 }}
                transition={{
                  delay: 0.25 + i * 0.12,
                  duration: 1.1,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                {c}
              </motion.span>
            </span>
          ))}
        </div>
        <span className="sr-only">MUSE</span>
      </div>

      {/* 3D blob centered over the wordmark/title gap */}
      <motion.div
        initial={{ opacity: 0, scale: 0.55 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.85, duration: 1.3, ease: [0.22, 1, 0.36, 1] }}
        className="absolute inset-0 z-20 flex items-center justify-center pointer-events-none"
      >
        <div className="w-[44vmin] h-[44vmin] md:w-[36vmin] md:h-[36vmin] max-w-[480px] max-h-[480px]">
          <BlobScene />
        </div>
      </motion.div>

      {/* Bottom: mixed-style title + CTA */}
      <div className="relative z-30 mt-auto px-6 pb-12 md:pb-16 flex flex-col items-center text-center">
        <motion.h2
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.45, duration: 0.9 }}
          className="tracking-tight"
        >
          <span className="block text-base md:text-lg uppercase tracking-[0.32em] text-bone/65 font-medium">
            An AI Creative Director
          </span>
          <span className="block font-serif italic text-3xl md:text-5xl mt-3 text-bone">
            for teams.
          </span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.7, duration: 0.8 }}
          className="mt-5 max-w-md text-bone/65 text-sm md:text-base leading-relaxed"
        >
          Drop in a campaign. Get a complete creative system in five minutes —
          starting with your brand DNA.
        </motion.p>

        <motion.button
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.95, duration: 0.7 }}
          onClick={() => {
            synth.play("chordRich", 392);
            onStart();
          }}
          onMouseEnter={() => synth.preview("chordRich", 392)}
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.96 }}
          className="mt-7 px-8 py-3.5 rounded-full bg-bone text-ink font-medium text-sm shadow-[0_25px_70px_-20px_rgba(244,240,232,0.55)]"
        >
          Begin the discovery →
        </motion.button>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.3, duration: 0.7 }}
          className="mt-6 text-[11px] uppercase tracking-[0.35em] text-bone/40"
        >
          5 questions · ≈ 90 seconds
        </motion.div>
      </div>
    </motion.section>
  );
}
