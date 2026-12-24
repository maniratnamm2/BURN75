import { exerciseBySlug } from "./exercises";

export const TOTAL_DAYS = 75;
export const DELOAD_WEEK = 6;

export type DayKind = "strength" | "cardio" | "intervals" | "recovery" | "rest";
export type PhaseNumber = 1 | 2 | 3;

export interface Phase {
  number: PhaseNumber;
  name: string;
  startDay: number;
  endDay: number;
  goal: string;
  lifting: string;
  effort: string;
  rest: string;
  cardio: string;
}

export const phases: Phase[] = [
  {
    number: 1,
    name: "Foundation",
    startDay: 1,
    endDay: 25,
    goal: "Learn every movement and make training a habit.",
    lifting: "2-3 sets of 10-12 reps",
    effort: "Finish each set with 3-4 reps left in you",
    rest: "60-90 seconds between sets",
    cardio: "About 150 minutes a week, all steady",
  },
  {
    number: 2,
    name: "Build",
    startDay: 26,
    endDay: 50,
    goal: "Move to barbell lifts, add sets, and start interval training.",
    lifting: "3 sets of 8-12 reps",
    effort: "Finish each set with 2-3 reps left in you",
    rest: "90-120 seconds between sets",
    cardio: "About 180-220 minutes a week, one interval day",
  },
  {
    number: 3,
    name: "Peak",
    startDay: 51,
    endDay: 75,
    goal: "Lift your heaviest weights and reach your best fitness.",
    lifting: "4 sets of 6-10 reps on main lifts, 3 sets of 10-15 on the rest",
    effort: "Finish each set with 1-2 reps left in you",
    rest: "2-3 minutes on main lifts, 60-90 seconds on the rest",
    cardio: "About 220-300 minutes a week, intervals plus finishers",
  },
];

export interface WorkoutItem {
  slug: string;
  sets: number;
  /** Reps, time or distance for each set, e.g. "10-12 reps" or "35 min". */
  amount: string;
  rest: string;
  effort: string;
  note?: string;
}

export interface ProgramDay {
  day: number;
  week: number;
  phase: PhaseNumber;
  kind: DayKind;
  deload: boolean;
  title: string;
  focus: string;
  minutes: number;
  /** Minutes of cardio in this session, counted towards the weekly total. */
  cardioMinutes: number;
  items: WorkoutItem[];
  tips: string[];
}

export function phaseForDay(day: number): Phase {
  const phase = phases.find((p) => day >= p.startDay && day <= p.endDay);
  if (!phase) throw new Error(`Day ${day} is outside the programme`);
  return phase;
}

type Role = "main" | "accessory" | "core" | "carry" | "finisher";
type Slot = [slug: string, role: Role, note?: string];

const strengthTemplates: Record<PhaseNumber, Record<"A" | "B" | "C", Slot[]>> = {
  1: {
    A: [
      ["goblet-squat", "main"],
      ["push-up", "main", "Hands on a bench if you cannot reach the floor with a straight body."],
      ["lat-pulldown", "main"],
      ["romanian-deadlift", "main", "Use two dumbbells while you learn the hinge."],
      ["plank", "core"],
    ],
    B: [
      ["leg-press", "main"],
      ["incline-dumbbell-press", "main"],
      ["seated-cable-row", "main"],
      ["hip-thrust", "main", "Start with bodyweight or one dumbbell on your hips."],
      ["dead-bug", "core"],
      ["farmers-carry", "carry"],
    ],
    C: [
      ["walking-lunge", "main", "Bodyweight first. Add dumbbells once you are steady."],
      ["overhead-press", "main", "Dumbbells are fine in this phase."],
      ["dumbbell-row", "main"],
      ["face-pull", "accessory"],
      ["dead-bug", "core"],
      ["kettlebell-swing", "finisher", "Light bell. This phase is for learning the hip snap."],
    ],
  },
  2: {
    A: [
      ["back-squat", "main", "Start with the empty bar and add a little each week."],
      ["bench-press", "main"],
      ["lat-pulldown", "main"],
      ["romanian-deadlift", "main"],
      ["hanging-knee-raise", "core"],
    ],
    B: [
      ["leg-press", "main"],
      ["incline-dumbbell-press", "main"],
      ["seated-cable-row", "main"],
      ["hip-thrust", "main"],
      ["face-pull", "accessory"],
      ["farmers-carry", "carry"],
    ],
    C: [
      ["walking-lunge", "main"],
      ["overhead-press", "main"],
      ["dumbbell-row", "main"],
      ["push-up", "accessory"],
      ["plank", "core"],
      ["kettlebell-swing", "finisher"],
    ],
  },
  3: {
    A: [
      ["back-squat", "main"],
      ["bench-press", "main"],
      ["lat-pulldown", "main"],
      ["hip-thrust", "accessory"],
      ["hanging-knee-raise", "core"],
      ["burpee", "finisher"],
    ],
    B: [
      ["deadlift", "main", "Keep it to 5-8 reps and reset on the floor each rep."],
      ["incline-dumbbell-press", "main"],
      ["seated-cable-row", "main"],
      ["leg-press", "accessory"],
      ["face-pull", "accessory"],
      ["farmers-carry", "carry"],
    ],
    C: [
      ["walking-lunge", "main"],
      ["overhead-press", "main"],
      ["dumbbell-row", "main"],
      ["romanian-deadlift", "accessory"],
      ["push-up", "accessory"],
      ["mountain-climber", "finisher"],
    ],
  },
};

const strengthFocus: Record<"A" | "B" | "C", string> = {
  A: "Squat, push and pull",
  B: "Hinge, press and row",
  C: "Single-leg, shoulders and conditioning",
};

function mainSets(phase: PhaseNumber, week: number): number {
  if (phase === 1) return week === 1 ? 2 : 3;
  if (phase === 2) return 3;
  return 4;
}

function buildItem(slot: Slot, phase: PhaseNumber, week: number, deload: boolean): WorkoutItem {
  const [slug, role, note] = slot;
  const effortByPhase: Record<PhaseNumber, string> = {
    1: "Leave 3-4 reps in the tank",
    2: "Leave 2-3 reps in the tank",
    3: "Leave 1-2 reps in the tank",
  };
  const effort = deload ? "Easy: leave 4 or more reps in the tank" : effortByPhase[phase];
  let item: WorkoutItem;

  if (role === "main") {
    const reps = phase === 1 ? "10-12 reps" : phase === 2 ? "8-12 reps" : "6-10 reps";
    const rest = phase === 1 ? "60-90 sec" : phase === 2 ? "90-120 sec" : "2-3 min";
    item = { slug, sets: mainSets(phase, week), amount: reps, rest, effort };
  } else if (role === "accessory") {
    item = {
      slug,
      sets: phase === 1 ? 2 : 3,
      amount: phase === 3 ? "10-15 reps" : "12-15 reps",
      rest: "60-90 sec",
      effort,
    };
  } else if (role === "core") {
    const amount =
      slug === "plank"
        ? phase === 1
          ? "20-30 sec hold"
          : "30-40 sec hold"
        : slug === "dead-bug"
          ? "8 slow reps each side"
          : "8-12 reps";
    item = { slug, sets: 3, amount, rest: "45-60 sec", effort: "Stop when form slips" };
  } else if (role === "carry") {
    const amount = phase === 1 ? "30 m walk" : phase === 2 ? "40 m walk" : "40 m walk, heavier";
    item = { slug, sets: 3, amount, rest: "60 sec", effort: "Heavy, but stand tall throughout" };
  } else {
    const amount =
      slug === "kettlebell-swing"
        ? phase === 1
          ? "10 reps"
          : "15 reps"
        : slug === "burpee"
          ? "8 reps"
          : "30 sec";
    item = {
      slug,
      sets: phase === 1 ? 3 : phase === 2 ? 4 : 5,
      amount,
      rest: "45-60 sec",
      effort: "Fast but clean",
    };
  }

  if (deload) item.sets = Math.max(1, Math.ceil(item.sets / 2));
  if (note) item.note = note;
  return item;
}

function steadyWalk(minutes: number, note?: string): WorkoutItem {
  const item: WorkoutItem = {
    slug: "incline-walk",
    sets: 1,
    amount: `${minutes} min`,
    rest: "None",
    effort: "You can talk in full sentences",
  };
  if (note) item.note = note;
  return item;
}

function buildDay(day: number): ProgramDay {
  const week = Math.ceil(day / 7);
  const slot = ((day - 1) % 7) + 1;
  const phase = phaseForDay(day).number;
  const deload = week === DELOAD_WEEK;
  const base = { day, week, phase, deload };
  const deloadTip = "Deload week: half the sets, lighter effort, no intervals. This is where your body catches up.";

  if (slot === 1 || slot === 3 || slot === 5) {
    const key = slot === 1 ? "A" : slot === 3 ? "B" : "C";
    const walk = deload ? 10 : phase === 1 ? 10 : phase === 2 ? 15 : 20;
    const items = strengthTemplates[phase][key].map((s) => buildItem(s, phase, week, deload));
    items.push(steadyWalk(walk, "Straight after lifting, while you are already warm."));
    const tips = [
      "Warm up for 6 minutes on any cardio machine, then do 1-2 light sets of your first lift.",
      "When you hit the top of the rep range on every set, add a little weight next time (2-10%).",
    ];
    if (deload) tips.unshift(deloadTip);
    if (day === TOTAL_DAYS) tips.unshift("Last session. Compare today's weights with day 5 and see how far you have come.");
    return {
      ...base,
      kind: "strength",
      title: `Strength ${key}`,
      focus: strengthFocus[key],
      minutes: (phase === 1 ? 45 : phase === 2 ? 55 : 65) - (deload ? 15 : 0),
      cardioMinutes: walk,
      items,
      tips,
    };
  }

  if (slot === 2) {
    const minutes = deload ? 30 : phase === 1 ? 35 : phase === 2 ? 45 : 55;
    return {
      ...base,
      kind: "cardio",
      title: "Steady cardio and core",
      focus: "Easy-pace fat burning",
      minutes: minutes + 10,
      cardioMinutes: minutes,
      items: [
        steadyWalk(minutes, "Swap for an easy bike or cross-trainer session if you prefer."),
        { slug: "plank", sets: 3, amount: phase === 1 ? "20-30 sec hold" : "30-40 sec hold", rest: "45 sec", effort: "Full tension" },
        { slug: "dead-bug", sets: 2, amount: "8 slow reps each side", rest: "45 sec", effort: "Back stays flat" },
      ],
      tips: deload ? [deloadTip] : ["Keep this one easy. It should leave you fresher for tomorrow's lifting, not tired."],
    };
  }

  if (slot === 4) {
    const minutes = phase === 1 ? 45 : 60;
    return {
      ...base,
      kind: "recovery",
      title: "Active recovery",
      focus: "Walk and loosen up",
      minutes,
      cardioMinutes: minutes,
      items: [
        {
          slug: "incline-walk",
          sets: 1,
          amount: `${minutes} min`,
          rest: "None",
          effort: "Gentle",
          note: "Outdoors on flat ground is ideal. Split it into two walks if that is easier.",
        },
      ],
      tips: [
        "Aim for 7,000-10,000 steps today.",
        "Spend 10 minutes stretching hips, hamstrings and chest in the evening.",
      ],
    };
  }

  if (slot === 6) {
    if (phase === 1 || deload) {
      const minutes = deload ? 30 : 40;
      return {
        ...base,
        kind: "cardio",
        title: "Long steady cardio",
        focus: "Build your engine",
        minutes,
        cardioMinutes: minutes,
        items: [steadyWalk(minutes, "Or 20 minutes of walking plus 20 minutes of easy cycling.")],
        tips: deload
          ? [deloadTip]
          : ["Intervals start in phase 2. For now, steady work builds the base that makes them possible."],
      };
    }
    const useRower = week % 2 === 0;
    const rounds = phase === 2 ? 8 : 10;
    const steady = phase === 2 ? 15 : 20;
    const interval: WorkoutItem = useRower
      ? {
          slug: "rowing-intervals",
          sets: rounds,
          amount: "30 sec hard",
          rest: phase === 2 ? "90 sec easy" : "60 sec easy",
          effort: "8-9 out of 10",
        }
      : {
          slug: "bike-intervals",
          sets: rounds,
          amount: "30 sec hard",
          rest: phase === 2 ? "90 sec easy" : "60 sec easy",
          effort: "8-9 out of 10",
        };
    const intervalMinutes = Math.round((rounds * (phase === 2 ? 120 : 90)) / 60);
    return {
      ...base,
      kind: "intervals",
      title: "Intervals",
      focus: useRower ? "Rowing sprints" : "Bike sprints",
      minutes: intervalMinutes + steady + 10,
      cardioMinutes: intervalMinutes + steady + 5,
      items: [interval, steadyWalk(steady, "Cool down at an easy pace.")],
      tips: [
        "Warm up for 5 minutes at an easy pace before the first sprint.",
        "Your last sprint should be as strong as your first. If not, start a little slower.",
      ],
    };
  }

  return {
    ...base,
    kind: "rest",
    title: "Rest day",
    focus: "Recover and reset",
    minutes: 0,
    cardioMinutes: 0,
    items: [],
    tips: [
      "No training. A relaxed walk is fine and still counts towards your steps.",
      "Sleep at least 7 hours. Fat loss and strength both depend on it.",
      "Use today to shop and prepare protein-rich meals for the week.",
    ],
  };
}

export const program: ProgramDay[] = Array.from({ length: TOTAL_DAYS }, (_, i) => buildDay(i + 1));

export function getDay(day: number): ProgramDay | undefined {
  return program[day - 1];
}

export function weeks(): ProgramDay[][] {
  const out: ProgramDay[][] = [];
  for (const d of program) {
    const list = out[d.week - 1] ?? [];
    list.push(d);
    out[d.week - 1] = list;
  }
  return out;
}

/** First day not yet completed, or the last day once everything is done. */
export function nextDay(completed: ReadonlySet<number>): ProgramDay {
  const next = program.find((d) => !completed.has(d.day)) ?? program[TOTAL_DAYS - 1];
  if (!next) throw new Error("Programme is empty");
  return next;
}

// Fail loudly at load if a template names an exercise that has no guide.
for (const d of program) {
  for (const item of d.items) {
    if (!exerciseBySlug.has(item.slug)) throw new Error(`No guide for ${item.slug}`);
  }
}
