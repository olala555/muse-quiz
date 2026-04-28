import data from "@/data/questions.json";
import type { Voice } from "@/lib/sound";

export type Texture =
  | "glass"
  | "concrete"
  | "fabric"
  | "metal"
  | "vibrant"
  | "tech"
  | "neutral"
  | "contrast";

export type Vibe = "calm" | "bold" | "playful" | "premium";

export interface Option {
  id: string;
  label: string;
  sub: string;
  texture: Texture;
  vibe: Vibe;
  voice: Voice;
  tone: number;
}

export interface Question {
  id: string;
  index: number;
  eyebrow: string;
  title: string;
  highlight?: string;
  options: Option[];
}

export const questions = data as Question[];
