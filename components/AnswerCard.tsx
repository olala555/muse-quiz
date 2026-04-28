"use client";

import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useRef } from "react";
import { synth } from "@/lib/sound";
import { cn } from "@/lib/cn";
import type { Option } from "@/lib/quiz";
import { CardGraphic } from "./CardGraphic";

const vibeMotion = {
  calm:    { hoverScale: 1.025, tap: 0.985, y: -3, dur: 0.7 },
  bold:    { hoverScale: 1.045, tap: 0.96,  y: -6, dur: 0.35 },
  playful: { hoverScale: 1.05,  tap: 0.94,  y: -7, dur: 0.4  },
  premium: { hoverScale: 1.03,  tap: 0.97,  y: -4, dur: 0.55 },
};

const lightTextures: Option["texture"][] = ["fabric", "metal", "vibrant", "neutral"];

export function AnswerCard({
  option,
  index,
  onSelect,
  selected,
  dimmed,
}: {
  option: Option;
  index: number;
  onSelect: (o: Option) => void;
  selected: boolean;
  dimmed: boolean;
}) {
  const m = vibeMotion[option.vibe];
  const ref = useRef<HTMLButtonElement>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-1, 1], [3, -3]), { stiffness: 200, damping: 22 });
  const ry = useSpring(useTransform(mx, [-1, 1], [-3, 3]), { stiffness: 200, damping: 22 });

  const handleMove = (e: React.MouseEvent) => {
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    mx.set(px * 2 - 1);
    my.set(py * 2 - 1);
    if (ref.current) {
      ref.current.style.setProperty("--mx", `${px * 100}%`);
      ref.current.style.setProperty("--my", `${py * 100}%`);
    }
  };

  const isLight = lightTextures.includes(option.texture);

  return (
    <motion.button
      ref={ref}
      type="button"
      onMouseMove={handleMove}
      onMouseLeave={() => {
        mx.set(0);
        my.set(0);
      }}
      onMouseEnter={() => synth.preview(option.voice, option.tone)}
      onClick={() => {
        synth.play(option.voice, option.tone);
        onSelect(option);
      }}
      initial={{ opacity: 0, y: 24, rotateX: 6 }}
      animate={{
        opacity: dimmed ? 0.22 : 1,
        y: 0,
        rotateX: 0,
        scale: selected ? 1.02 : 1,
      }}
      transition={{
        delay: 0.07 * index,
        duration: m.dur,
        ease: [0.22, 1, 0.36, 1],
      }}
      whileHover={!selected && !dimmed ? { scale: m.hoverScale, y: m.y } : undefined}
      whileTap={{ scale: m.tap }}
      style={{ rotateX: rx, rotateY: ry, transformPerspective: 1200 }}
      className={cn(
        "card group relative h-full min-h-[170px] rounded-3xl p-5 md:p-6 text-left overflow-hidden",
        "transition-shadow duration-500 will-change-transform",
        `tex-${option.texture}`,
        selected
          ? "ring-2 ring-bone/85 shadow-[0_30px_90px_-20px_rgba(244,240,232,0.45)]"
          : "shadow-[0_18px_50px_-22px_rgba(0,0,0,0.7)] hover:shadow-[0_28px_70px_-22px_rgba(0,0,0,0.9)]"
      )}
    >
      <div className="glow-ring" />

      <div className="relative z-10 h-full flex flex-col">
        <div className="flex items-start justify-between">
          <span
            className={cn(
              "text-[10px] uppercase tracking-[0.35em] font-medium",
              isLight ? "text-ink/55" : "text-bone/55"
            )}
          >
            {String(index + 1).padStart(2, "0")}
          </span>
          <motion.div
            animate={selected ? { scale: 1, opacity: 1 } : { scale: 0.4, opacity: 0 }}
            transition={{ type: "spring", stiffness: 420, damping: 22 }}
            className={cn(
              "w-6 h-6 rounded-full flex items-center justify-center text-[12px] font-medium",
              isLight ? "bg-ink text-bone" : "bg-bone text-ink"
            )}
          >
            ✓
          </motion.div>
        </div>

        <div className="flex-1 flex items-center justify-center py-2">
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.15 + index * 0.07, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className={cn(isLight ? "text-ink/85" : "text-bone/90")}
          >
            <CardGraphic id={option.id} />
          </motion.div>
        </div>

        <div>
          <h3 className="font-serif text-lg md:text-xl leading-[1.1] tracking-tight">
            {option.label}
          </h3>
          <p
            className={cn(
              "mt-1 text-[12px] md:text-[13px] leading-snug",
              isLight ? "text-ink/65" : "text-bone/65"
            )}
          >
            {option.sub}
          </p>
        </div>
      </div>
    </motion.button>
  );
}
