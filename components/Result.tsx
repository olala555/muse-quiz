"use client";

import { motion } from "framer-motion";
import { useEffect, useRef } from "react";
import type { Option } from "@/lib/quiz";
import { synth } from "@/lib/sound";
import { cn } from "@/lib/cn";
import { CardGraphic } from "./CardGraphic";

const labelMap: Record<string, string> = {
  personality: "Personality",
  material: "Material",
  motion: "Motion",
  color: "Color",
  promise: "Promise",
};

const lightTextures: Option["texture"][] = ["fabric", "metal", "vibrant", "neutral"];

export function Result({
  answers,
  onRestart,
}: {
  answers: Array<[string, Option]>;
  onRestart: () => void;
}) {
  const fired = useRef(false);
  useEffect(() => {
    if (fired.current) return;
    fired.current = true;
    answers.forEach(([, opt], i) => {
      window.setTimeout(() => synth.preview(opt.voice, opt.tone), 700 + i * 320);
    });
    window.setTimeout(
      () => synth.play("chordRich", 392),
      700 + answers.length * 320 + 200
    );
  }, [answers]);

  return (
    <motion.section
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8 }}
      className="relative min-h-screen flex flex-col items-center justify-center px-6 py-24 text-center"
    >
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="text-[11px] uppercase tracking-[0.45em] text-bone/55 mb-6"
      >
        your brand dna
      </motion.div>

      <motion.h1
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.95, delay: 0.1 }}
        className="font-serif text-5xl md:text-7xl leading-[0.95] max-w-3xl tracking-tight"
      >
        A creative system,
        <br />
        <em className="italic">assembling.</em>
      </motion.h1>

      <div className="mt-12 w-full max-w-3xl grid grid-cols-2 md:grid-cols-5 gap-3 md:gap-4">
        {answers.map(([qid, opt], i) => {
          const isLight = lightTextures.includes(opt.texture);
          return (
            <motion.div
              key={qid}
              initial={{ opacity: 0, y: 60, rotateX: 30 }}
              animate={{ opacity: 1, y: 0, rotateX: 0 }}
              transition={{
                delay: 0.6 + i * 0.28,
                duration: 0.85,
                ease: [0.22, 1, 0.36, 1],
              }}
              className={cn(
                "relative rounded-2xl p-4 aspect-[3/4] flex flex-col justify-between text-left overflow-hidden shadow-[0_22px_55px_-25px_rgba(0,0,0,0.7)]",
                `tex-${opt.texture}`
              )}
              style={{ transformPerspective: 1000 }}
            >
              <div
                className={cn(
                  "text-[9px] uppercase tracking-[0.32em] font-medium",
                  isLight ? "text-ink/55" : "text-bone/55"
                )}
              >
                {labelMap[qid]}
              </div>
              <div
                className={cn(
                  "self-center my-1",
                  isLight ? "text-ink/85" : "text-bone/85"
                )}
              >
                <CardGraphic id={opt.id} className="w-10 h-10 md:w-12 md:h-12" />
              </div>
              <div>
                <div className="font-serif text-base leading-tight">
                  {opt.label}
                </div>
                <div
                  className={cn(
                    "text-[10px] mt-1",
                    isLight ? "text-ink/60" : "text-bone/60"
                  )}
                >
                  {opt.sub}
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 + answers.length * 0.28 + 0.4, duration: 0.7 }}
        className="mt-14 max-w-md text-bone/65 text-sm md:text-base leading-relaxed"
      >
        Five signals. One direction. MUSE will translate this into a complete
        creative system — visual, tonal, and ready to brief.
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 + answers.length * 0.28 + 0.65, duration: 0.7 }}
        className="mt-8 flex flex-wrap items-center gap-3 justify-center"
      >
        <button
          onMouseEnter={() => synth.preview("chordRich", 392)}
          onClick={() => synth.play("chordRich", 392)}
          className="px-7 py-3.5 rounded-full bg-bone text-ink font-medium text-sm shadow-[0_25px_70px_-20px_rgba(244,240,232,0.55)] hover:scale-[1.035] active:scale-[0.97] transition-transform"
        >
          Generate creative system →
        </button>
        <button
          onMouseEnter={() => synth.preview("chordWarm", 220)}
          onClick={() => {
            synth.play("chordMajor", 261.63);
            onRestart();
          }}
          className="px-6 py-3.5 rounded-full border border-bone/25 text-bone/80 text-sm hover:bg-bone/5 transition-colors"
        >
          Start over
        </button>
      </motion.div>
    </motion.section>
  );
}
