import { createFileRoute, Link } from "@tanstack/react-router";
import { Check } from "lucide-react";

import { kindDot, kindLabel } from "@/components/kind";
import { phases, weeks } from "@/data/program";
import { useProgress } from "@/lib/progress";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/plan")({
  head: () => ({
    meta: [
      { title: "The 75-day schedule — Burn75" },
      {
        name: "description",
        content:
          "Every day of the 75-day fat-loss gym plan: three strength sessions, steady cardio, intervals, recovery and rest each week.",
      },
      { property: "og:title", content: "The 75-day schedule — Burn75" },
      {
        property: "og:description",
        content: "Day-by-day gym schedule across three phases: Foundation, Build and Peak.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: PlanPage,
});

function PlanPage() {
  const { isDone } = useProgress();
  const allWeeks = weeks();

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <p className="eyebrow">The schedule</p>
      <h1 className="mt-3 text-5xl md:text-7xl">All 75 days</h1>
      <p className="mt-4 max-w-2xl text-muted-foreground">
        Each week has three strength sessions on non-consecutive days, two cardio days, one easy recovery day and one
        full rest day. Tap any day to see the workout.
      </p>

      {phases.map((phase) => (
        <section key={phase.number} className="mt-12">
          <div className="flex flex-wrap items-end justify-between gap-3 border-b pb-4">
            <div>
              <p className="eyebrow">
                Phase {phase.number} · Days {phase.startDay}–{phase.endDay}
              </p>
              <h2 className="mt-2 text-4xl">{phase.name}</h2>
            </div>
            <p className="max-w-md text-sm text-muted-foreground">
              {phase.goal} {phase.lifting}. {phase.effort}.
            </p>
          </div>

          <div className="mt-6 space-y-6">
            {allWeeks.map((week, i) => {
              const days = week.filter((d) => d.phase === phase.number);
              if (days.length === 0) return null;
              return (
                <div key={i}>
                  <h3 className="mb-2 text-sm font-bold tracking-widest text-muted-foreground [font-family:var(--font-sans)]">
                    Week {i + 1}
                    {days[0]?.deload ? " · Deload" : ""}
                  </h3>
                  <ol className="grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-7">
                    {days.map((d) => {
                      const done = isDone(d.day);
                      return (
                        <li key={d.day}>
                          <Link
                            to="/day/$day"
                            params={{ day: String(d.day) }}
                            className={cn(
                              "flex h-full flex-col rounded-lg border bg-card p-3 transition-colors hover:border-primary/70",
                              done && "border-primary/50 bg-accent/50",
                            )}
                          >
                            <div className="flex items-center justify-between">
                              <span className="font-display text-2xl">{d.day}</span>
                              {done ? (
                                <span className="flex size-5 items-center justify-center rounded-full bg-ember text-primary-foreground">
                                  <Check className="size-3.5" aria-label="Done" />
                                </span>
                              ) : (
                                <span className={cn("size-2.5 rounded-full", kindDot[d.kind])} aria-hidden />
                              )}
                            </div>
                            <span className="mt-2 text-sm font-bold leading-tight">{d.title}</span>
                            <span className="mt-1 text-xs text-muted-foreground">
                              {kindLabel[d.kind]}
                              {d.minutes > 0 ? ` · ${d.minutes} min` : ""}
                            </span>
                          </Link>
                        </li>
                      );
                    })}
                  </ol>
                </div>
              );
            })}
          </div>
        </section>
      ))}
    </div>
  );
}
