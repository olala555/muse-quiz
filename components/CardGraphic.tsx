"use client";

import { motion } from "framer-motion";
import type { JSX } from "react";

const VB = "0 0 100 100";

const Calm = () => (
  <svg viewBox={VB} className="w-full h-full overflow-visible">
    {[18, 30, 42].map((r, i) => (
      <motion.circle
        key={r}
        cx={50}
        cy={50}
        r={r}
        fill="none"
        stroke="currentColor"
        strokeWidth={1.4}
        opacity={0.85 - i * 0.22}
        animate={{ scale: [1, 1.06, 1] }}
        transition={{
          duration: 4 + i * 0.4,
          repeat: Infinity,
          ease: "easeInOut",
          delay: i * 0.5,
        }}
        style={{ transformOrigin: "50px 50px" }}
      />
    ))}
    <circle cx={50} cy={50} r={4.5} fill="currentColor" />
  </svg>
);

const Bold = () => (
  <svg viewBox={VB} className="w-full h-full">
    <rect x={26} y={22} width={26} height={68} fill="currentColor" opacity={0.22} />
    <rect x={36} y={14} width={26} height={68} fill="currentColor" opacity={0.5} />
    <rect x={46} y={6} width={26} height={68} fill="currentColor" />
  </svg>
);

const Curious = () => (
  <svg viewBox={VB} className="w-full h-full">
    <motion.path
      d="M 50 88 Q 50 62 70 60 Q 90 58 80 38 Q 70 18 50 26 Q 32 34 48 44"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      initial={{ pathLength: 0 }}
      animate={{ pathLength: 1 }}
      transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
    />
    <motion.circle
      cx={50}
      cy={88}
      r={3}
      fill="currentColor"
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      transition={{ delay: 1.5, duration: 0.4 }}
    />
  </svg>
);

const Warm = () => (
  <svg viewBox={VB} className="w-full h-full">
    <motion.g
      animate={{ rotate: 360 }}
      transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
      style={{ transformOrigin: "50px 50px" }}
    >
      {Array.from({ length: 12 }).map((_, i) => {
        const a = (i / 12) * Math.PI * 2;
        const x1 = 50 + Math.cos(a) * 28;
        const y1 = 50 + Math.sin(a) * 28;
        const x2 = 50 + Math.cos(a) * 42;
        const y2 = 50 + Math.sin(a) * 42;
        return (
          <line
            key={i}
            x1={x1}
            y1={y1}
            x2={x2}
            y2={y2}
            stroke="currentColor"
            strokeWidth={1.8}
            strokeLinecap="round"
          />
        );
      })}
    </motion.g>
    <circle cx={50} cy={50} r={14} fill="currentColor" />
  </svg>
);

const Glass = () => (
  <svg viewBox={VB} className="w-full h-full">
    <rect
      x={18}
      y={22}
      width={48}
      height={62}
      rx={4}
      fill="currentColor"
      opacity={0.22}
      stroke="currentColor"
      strokeOpacity={0.8}
      strokeWidth={1}
    />
    <rect
      x={32}
      y={14}
      width={48}
      height={62}
      rx={4}
      transform="rotate(8 56 45)"
      fill="currentColor"
      opacity={0.18}
      stroke="currentColor"
      strokeOpacity={0.8}
      strokeWidth={1}
    />
    <rect
      x={26}
      y={28}
      width={48}
      height={62}
      rx={4}
      transform="rotate(-5 50 59)"
      fill="currentColor"
      opacity={0.14}
      stroke="currentColor"
      strokeOpacity={0.7}
      strokeWidth={1}
    />
  </svg>
);

const Concrete = () => (
  <svg viewBox={VB} className="w-full h-full">
    {Array.from({ length: 5 }).flatMap((_, r) =>
      Array.from({ length: 5 }).map((__, c) => (
        <circle
          key={`${r}-${c}`}
          cx={20 + c * 15}
          cy={20 + r * 15}
          r={2.2}
          fill="currentColor"
          opacity={0.45 + ((r + c) % 2) * 0.35}
        />
      ))
    )}
  </svg>
);

const Fabric = () => (
  <svg viewBox={VB} className="w-full h-full">
    {[26, 44, 62, 80].map((y, i) => (
      <motion.path
        key={y}
        d={`M 8 ${y} Q 28 ${y - 10}, 50 ${y} T 92 ${y}`}
        fill="none"
        stroke="currentColor"
        strokeWidth={1.7}
        strokeLinecap="round"
        opacity={0.75}
        animate={{
          d: [
            `M 8 ${y} Q 28 ${y - 10}, 50 ${y} T 92 ${y}`,
            `M 8 ${y} Q 28 ${y + 10}, 50 ${y} T 92 ${y}`,
            `M 8 ${y} Q 28 ${y - 10}, 50 ${y} T 92 ${y}`,
          ],
        }}
        transition={{
          duration: 5 + i * 0.4,
          repeat: Infinity,
          ease: "easeInOut",
          delay: i * 0.2,
        }}
      />
    ))}
  </svg>
);

const Metal = () => (
  <svg viewBox={VB} className="w-full h-full">
    <defs>
      <linearGradient id="metGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="currentColor" stopOpacity={0.95} />
        <stop offset="50%" stopColor="currentColor" stopOpacity={0.35} />
        <stop offset="100%" stopColor="currentColor" stopOpacity={0.9} />
      </linearGradient>
    </defs>
    <path
      d="M 50 8 L 88 50 L 50 92 L 12 50 Z"
      fill="url(#metGrad)"
      stroke="currentColor"
      strokeWidth={1.4}
    />
    <path d="M 50 8 L 88 50 L 50 50 Z" fill="currentColor" opacity={0.32} />
  </svg>
);

const Smooth = () => (
  <svg viewBox={VB} className="w-full h-full">
    <motion.path
      d="M 8 70 C 30 70, 30 30, 50 30 C 70 30, 70 70, 92 70"
      fill="none"
      stroke="currentColor"
      strokeWidth={2.5}
      strokeLinecap="round"
      initial={{ pathLength: 0 }}
      animate={{ pathLength: [0, 1, 1, 0] }}
      transition={{
        duration: 5,
        times: [0, 0.5, 0.6, 1],
        ease: "easeInOut",
        repeat: Infinity,
      }}
    />
  </svg>
);

const Sharp = () => (
  <svg viewBox={VB} className="w-full h-full">
    <path
      d="M 8 65 L 28 35 L 42 70 L 58 25 L 76 60 L 92 30"
      fill="none"
      stroke="currentColor"
      strokeWidth={2.8}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const Playful = () => {
  const dots = [
    { x: 22, y: 32, r: 6.5, d: 0 },
    { x: 56, y: 18, r: 4.5, d: 0.3 },
    { x: 80, y: 38, r: 7.5, d: 0.5 },
    { x: 36, y: 58, r: 5.5, d: 0.8 },
    { x: 68, y: 70, r: 6, d: 1.0 },
    { x: 22, y: 78, r: 4, d: 1.2 },
  ];
  return (
    <svg viewBox={VB} className="w-full h-full">
      {dots.map((p, i) => (
        <motion.circle
          key={i}
          cx={p.x}
          cy={p.y}
          r={p.r}
          fill="currentColor"
          animate={{ y: [0, -6, 0], scale: [1, 1.12, 1] }}
          transition={{
            duration: 1.4 + (i % 3) * 0.2,
            delay: p.d,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
    </svg>
  );
};

const Still = () => (
  <svg viewBox={VB} className="w-full h-full">
    <line
      x1={12}
      y1={50}
      x2={88}
      y2={50}
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
    />
    <circle cx={50} cy={50} r={2.8} fill="currentColor" />
  </svg>
);

const Neutrals = () => (
  <svg viewBox={VB} className="w-full h-full">
    <circle cx={36} cy={42} r={22} fill="currentColor" opacity={0.32} />
    <circle cx={60} cy={36} r={22} fill="currentColor" opacity={0.27} />
    <circle cx={50} cy={62} r={22} fill="currentColor" opacity={0.4} />
  </svg>
);

const Contrast = () => (
  <svg viewBox={VB} className="w-full h-full">
    <rect x={14} y={14} width={36} height={72} rx={4} fill="#0a0a0f" />
    <rect x={50} y={14} width={36} height={72} rx={4} fill="#f4f0e8" />
    <circle cx={32} cy={50} r={4} fill="#f4f0e8" />
    <circle cx={68} cy={50} r={4} fill="#0a0a0f" />
  </svg>
);

const Vibrant = () => (
  <svg viewBox={VB} className="w-full h-full">
    <circle cx={36} cy={40} r={22} fill="#ff5e8a" opacity={0.85} />
    <circle cx={62} cy={36} r={22} fill="#ffb347" opacity={0.85} />
    <circle cx={50} cy={62} r={22} fill="#4ecdc4" opacity={0.85} />
  </svg>
);

const Tech = () => (
  <svg viewBox={VB} className="w-full h-full">
    <g stroke="currentColor" strokeWidth={1} opacity={0.5}>
      {[28, 44, 60, 76].map((p) => (
        <line key={`v${p}`} x1={p} y1={20} x2={p} y2={80} />
      ))}
      {[28, 44, 60, 76].map((p) => (
        <line key={`h${p}`} x1={20} y1={p} x2={80} y2={p} />
      ))}
    </g>
    <g fill="currentColor">
      <circle cx={28} cy={28} r={2.4} />
      <circle cx={76} cy={28} r={2.4} />
      <circle cx={28} cy={76} r={2.4} />
      <circle cx={76} cy={76} r={2.4} />
      <motion.circle
        cx={52}
        cy={52}
        r={4}
        animate={{ opacity: [0.4, 1, 0.4] }}
        transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
      />
    </g>
  </svg>
);

const Premium = () => (
  <svg viewBox={VB} className="w-full h-full">
    <path
      d="M 50 12 L 80 38 L 70 86 L 30 86 L 20 38 Z"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
    />
    <path d="M 20 38 L 80 38" stroke="currentColor" strokeWidth={1.6} />
    <path d="M 50 12 L 35 38 L 30 86" stroke="currentColor" strokeWidth={1} fill="none" />
    <path d="M 50 12 L 65 38 L 70 86" stroke="currentColor" strokeWidth={1} fill="none" />
    <path d="M 35 38 L 50 86" stroke="currentColor" strokeWidth={1} fill="none" />
    <path d="M 65 38 L 50 86" stroke="currentColor" strokeWidth={1} fill="none" />
  </svg>
);

const Different = () => (
  <svg viewBox={VB} className="w-full h-full">
    <path
      d="M 22 32 L 70 14 L 86 50 L 64 86 L 18 70 Z"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
    />
    <circle cx={62} cy={48} r={4} fill="currentColor" />
  </svg>
);

const Easy = () => (
  <svg viewBox={VB} className="w-full h-full">
    <motion.path
      d="M 22 52 L 42 72 L 80 28"
      fill="none"
      stroke="currentColor"
      strokeWidth={3.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      initial={{ pathLength: 0 }}
      animate={{ pathLength: 1 }}
      transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
    />
  </svg>
);

const Future = () => (
  <svg viewBox={VB} className="w-full h-full">
    <motion.path
      d="M 26 22 L 56 50 L 26 78"
      fill="none"
      stroke="currentColor"
      strokeWidth={3}
      strokeLinecap="round"
      strokeLinejoin="round"
      animate={{ x: [-4, 0, -4] }}
      transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
    />
    <motion.path
      d="M 50 22 L 80 50 L 50 78"
      fill="none"
      stroke="currentColor"
      strokeWidth={3}
      strokeLinecap="round"
      strokeLinejoin="round"
      opacity={0.4}
      animate={{ x: [0, 4, 0] }}
      transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
    />
  </svg>
);

const REGISTRY: Record<string, () => JSX.Element> = {
  calm: Calm,
  bold: Bold,
  curious: Curious,
  warm: Warm,
  glass: Glass,
  concrete: Concrete,
  fabric: Fabric,
  metal: Metal,
  smooth: Smooth,
  sharp: Sharp,
  playful: Playful,
  still: Still,
  neutrals: Neutrals,
  contrast: Contrast,
  vibrant: Vibrant,
  tech: Tech,
  premium: Premium,
  different: Different,
  easy: Easy,
  future: Future,
};

export function CardGraphic({
  id,
  className = "w-16 h-16 md:w-20 md:h-20",
}: {
  id: string;
  className?: string;
}) {
  const C = REGISTRY[id];
  if (!C) return null;
  return (
    <div className={`${className} relative pointer-events-none`}>
      <C />
    </div>
  );
}
