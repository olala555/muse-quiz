"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { AnswerCard } from "./AnswerCard";
import type { Question, Option } from "@/lib/quiz";

export function QuestionView({
  question,
  onAnswer,
}: {
  question: Question;
  onAnswer: (o: Option) => void;
}) {
  const [selected, setSelected] = useState<string | null>(null);

  const handleSelect = (o: Option) => {
    if (selected) return;
    setSelected(o.id);
    setTimeout(() => onAnswer(o), 720);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 22, filter: "blur(8px)" }}
      animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      exit={{ opacity: 0, y: -14, filter: "blur(6px)" }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="relative min-h-screen sm:h-screen flex flex-col px-6 pt-20 md:pt-24 pb-8 md:pb-10 max-w-6xl mx-auto"
    >
      <header className="shrink-0">
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.12, duration: 0.6 }}
          className="text-[11px] uppercase tracking-[0.4em] text-bone/55 mb-3"
        >
          {question.eyebrow}
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="font-serif text-3xl md:text-4xl lg:text-5xl leading-[1.04] max-w-3xl tracking-tight"
        >
          {question.title}{" "}
          {question.highlight && (
            <em className="italic text-bone/85">{question.highlight}</em>
          )}
        </motion.h2>
      </header>

      <div className="mt-6 md:mt-8 flex-1 grid grid-cols-1 sm:grid-cols-2 sm:grid-rows-2 gap-3 md:gap-4 min-h-0">
        {question.options.map((opt, i) => (
          <AnswerCard
            key={opt.id}
            option={opt}
            index={i}
            onSelect={handleSelect}
            selected={selected === opt.id}
            dimmed={selected !== null && selected !== opt.id}
          />
        ))}
      </div>
    </motion.div>
  );
}
