"use client";

import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import { Stage, type Tint } from "@/components/Stage";
import { Intro } from "@/components/Intro";
import { QuestionView } from "@/components/Question";
import { Result } from "@/components/Result";
import { Progress } from "@/components/Progress";
import { questions } from "@/lib/quiz";
import { synth } from "@/lib/sound";
import type { Option } from "@/lib/quiz";

type Phase = "intro" | "quiz" | "result";

const stepTints: Tint[] = ["default", "warm", "cool", "vibrant", "mono"];

export default function Page() {
  const [phase, setPhase] = useState<Phase>("intro");
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Array<[string, Option]>>([]);
  const [muted, setMuted] = useState(false);

  const tint: Tint =
    phase === "intro"
      ? "default"
      : phase === "result"
        ? "vibrant"
        : stepTints[step] ?? "default";

  const handleAnswer = (opt: Option) => {
    const q = questions[step];
    const next: Array<[string, Option]> = [...answers, [q.id, opt]];
    setAnswers(next);
    synth.whoosh();
    if (step + 1 < questions.length) {
      setStep(step + 1);
    } else {
      setTimeout(() => setPhase("result"), 380);
    }
  };

  const restart = () => {
    setStep(0);
    setAnswers([]);
    setPhase("intro");
  };

  const toggleMute = () => {
    const v = !muted;
    setMuted(v);
    synth.setMuted(v);
  };

  return (
    <main className="relative">
      <Stage tint={tint} />

      {phase === "quiz" && <Progress current={step} total={questions.length} />}

      <button
        type="button"
        aria-label={muted ? "Unmute sound" : "Mute sound"}
        onClick={toggleMute}
        className="fixed top-7 right-7 z-30 px-3.5 h-10 rounded-full border border-bone/15 text-bone/70 hover:text-bone hover:border-bone/40 transition-colors flex items-center gap-2 text-[10px] uppercase tracking-[0.3em]"
      >
        <span
          className={`w-1.5 h-1.5 rounded-full ${muted ? "bg-bone/30" : "bg-emerald-400"}`}
        />
        {muted ? "sound off" : "sound on"}
      </button>

      <AnimatePresence mode="wait">
        {phase === "intro" && <Intro key="intro" onStart={() => setPhase("quiz")} />}
        {phase === "quiz" && (
          <QuestionView
            key={questions[step].id}
            question={questions[step]}
            onAnswer={handleAnswer}
          />
        )}
        {phase === "result" && (
          <Result key="result" answers={answers} onRestart={restart} />
        )}
      </AnimatePresence>
    </main>
  );
}
