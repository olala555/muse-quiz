"use client";

import { motion } from "framer-motion";
import { synth } from "@/lib/sound";

export function Intro({ onStart }: { onStart: () => void }) {
  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, filter: "blur(8px)" }}
      transition={{ duration: 0.8 }}
      className="relative min-h-screen flex flex-col items-center justify-center px-6 text-center"
    >
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9 }}
        className="text-[11px] uppercase tracking-[0.45em] text-bone/55 mb-10"
      >
        muse · brand discovery
      </motion.div>

      <motion.h1
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.1, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
        className="font-serif text-5xl md:text-7xl lg:text-[5.5rem] leading-[0.95] max-w-4xl tracking-tight"
      >
        Discover your <em className="italic">brand DNA</em>
        <br />
        in five questions.
      </motion.h1>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.0, delay: 0.45 }}
        className="mt-7 text-bone/65 max-w-md text-base md:text-lg leading-relaxed"
      >
        Not a survey. A conversation with your future brand. Each answer shapes
        the visual, tonal, and emotional system MUSE will build for you.
      </motion.p>

      <motion.button
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.75 }}
        onClick={() => {
          synth.play("chordRich", 392);
          onStart();
        }}
        onMouseEnter={() => synth.preview("chordRich", 392)}
        whileHover={{ scale: 1.035 }}
        whileTap={{ scale: 0.97 }}
        className="mt-12 px-9 py-4 rounded-full bg-bone text-ink font-medium tracking-tight text-base shadow-[0_25px_70px_-20px_rgba(244,240,232,0.55)]"
      >
        Begin the discovery →
      </motion.button>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4 }}
        className="absolute bottom-10 text-[11px] uppercase tracking-[0.35em] text-bone/40"
      >
        sound on · 5 questions · ≈ 90 seconds
      </motion.div>
    </motion.section>
  );
}
