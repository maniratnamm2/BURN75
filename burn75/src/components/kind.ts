import type { DayKind } from "@/data/program";

export const kindLabel: Record<DayKind, string> = {
  strength: "Strength",
  cardio: "Cardio",
  intervals: "Intervals",
  recovery: "Recovery",
  rest: "Rest",
};

/** Dot / fill colour for each kind of day. */
export const kindDot: Record<DayKind, string> = {
  strength: "bg-primary",
  cardio: "bg-primary-glow",
  intervals: "bg-destructive",
  recovery: "bg-success",
  rest: "bg-muted-foreground/50",
};

export const kindText: Record<DayKind, string> = {
  strength: "text-primary",
  cardio: "text-primary-glow",
  intervals: "text-destructive",
  recovery: "text-success",
  rest: "text-muted-foreground",
};
