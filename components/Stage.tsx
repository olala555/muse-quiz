"use client";

import { motion } from "framer-motion";

const palettes = {
  default: ["#3a2ee0", "#ff7a59", "#1f80ff"],
  warm:    ["#ff9966", "#e07b5b", "#c98e6f"],
  cool:    ["#5b8cff", "#7c5bff", "#3a2ee0"],
  vibrant: ["#ff5e8a", "#ffb347", "#4ecdc4"],
  mono:    ["#3a3a44", "#6e6e7a", "#1f1f24"],
} as const;

export type Tint = keyof typeof palettes;

export function Stage({ tint = "default" }: { tint?: Tint }) {
  const colors = palettes[tint];
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden bg-ink">
      <motion.div
        key={tint + "-0"}
        className="orb"
        initial={{ opacity: 0 }}
        animate={{
          opacity: 0.55,
          x: [0, 60, -40, 0],
          y: [0, -40, 30, 0],
        }}
        transition={{
          opacity: { duration: 1.2 },
          x: { duration: 24, repeat: Infinity, ease: "easeInOut" },
          y: { duration: 24, repeat: Infinity, ease: "easeInOut" },
        }}
        style={{ width: 720, height: 720, background: colors[0], top: "-15%", left: "-10%" }}
      />
      <motion.div
        key={tint + "-1"}
        className="orb"
        initial={{ opacity: 0 }}
        animate={{
          opacity: 0.55,
          x: [0, -50, 30, 0],
          y: [0, 40, -30, 0],
        }}
        transition={{
          opacity: { duration: 1.2 },
          x: { duration: 28, repeat: Infinity, ease: "easeInOut" },
          y: { duration: 28, repeat: Infinity, ease: "easeInOut" },
        }}
        style={{ width: 620, height: 620, background: colors[1], bottom: "-20%", right: "-10%" }}
      />
      <motion.div
        key={tint + "-2"}
        className="orb"
        initial={{ opacity: 0 }}
        animate={{
          opacity: 0.35,
          x: [0, 40, -30, 0],
          y: [0, -30, 20, 0],
        }}
        transition={{
          opacity: { duration: 1.2 },
          x: { duration: 32, repeat: Infinity, ease: "easeInOut" },
          y: { duration: 32, repeat: Infinity, ease: "easeInOut" },
        }}
        style={{ width: 520, height: 520, background: colors[2], top: "30%", left: "40%" }}
      />
      <div className="grain" />
      <div className="vignette" />
    </div>
  );
}
