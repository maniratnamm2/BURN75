import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Check, Clock, Target, TriangleAlert, Zap } from "lucide-react";

import { ExerciseFigure } from "@/components/ExerciseFigure";
import { kindDot, kindLabel, kindText } from "@/components/kind";
import { Button } from "@/components/ui/button";
import { getExercise } from "@/data/exercises";
import { nextDay, phaseForDay, phases, program, TOTAL_DAYS } from "@/data/program";
import { useProgress } from "@/lib/progress";
import { cn } from "@/lib/utils";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Burn75 — 75-day gym plan for fat loss" },
      {
        name: "description",
        content:
          "Follow a 75-day gym schedule built for fat loss. Every exercise is illustrated, with the mistakes to avoid and how to make it work harder.",
      },
      { property: "og:title", content: "Burn75 — 75-day gym plan for fat loss" },
      {
        property: "og:description",
        content: "A day-by-day gym schedule with illustrated exercise guides, common mistakes and fixes.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const { completed, isDone } = useProgress();
  const today = nextDay(completed);
  const phase = phaseForDay(today.day);
  const doneCount = completed.size;
  const lead = today.items[0];
  const leadExercise = lead ? getExercise(lead.slug) : undefined;
  const finished = doneCount >= TOTAL_DAYS;

  return (
    <div className="mx-auto max-w-6xl px-4">
      <section className="grid gap-10 py-10 md:py-16 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
        <div>
          <p className="eyebrow">75-day gym plan for fat loss</p>
          <h1 className="mt-4 text-6xl sm:text-7xl lg:text-8xl">
            Seventy-five days.
            <br />
            <span className="text-ember">No guesswork.</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg text-muted-foreground">
            Open the app, do today's session. Every exercise shows you the exact start and finish position, the
            mistakes most people make, and how to get more out of each rep.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild size="lg" className="h-12 px-6 text-base font-bold shadow-ember">
              <Link to="/day/$day" params={{ day: String(today.day) }}>
                {finished ? "Review day 75" : doneCount === 0 ? "Start day 1" : `Continue day ${today.day}`}
                <ArrowRight />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="h-12 px-6 text-base font-bold">
              <Link to="/plan">See all 75 days</Link>
            </Button>
          </div>
          <dl className="mt-10 grid max-w-lg grid-cols-3 gap-4 border-t pt-6">
            {[
              ["3", "strength days a week"],
              ["25", "illustrated exercises"],
              ["3", "phases that get harder"],
            ].map(([n, label]) => (
              <div key={label}>
                <dt className="font-display text-4xl text-foreground">{n}</dt>
                <dd className="mt-1 text-xs font-medium text-muted-foreground">{label}</dd>
              </div>
            ))}
          </dl>
        </div>

        <Link
          to="/day/$day"
          params={{ day: String(today.day) }}
          className="group block overflow-hidden rounded-xl border bg-card transition-colors hover:border-primary/60"
        >
          {leadExercise ? (
            <ExerciseFigure slug={leadExercise.slug} name={leadExercise.name} priority className="rounded-none border-0" />
          ) : null}
          <div className="p-5">
            <div className="flex items-center justify-between gap-3">
              <p className="eyebrow">
                {finished ? "Plan complete" : "Up next"} · Day {today.day} of {TOTAL_DAYS}
              </p>
              <span className={cn("text-xs font-bold uppercase tracking-wider", kindText[today.kind])}>
                {kindLabel[today.kind]}
              </span>
            </div>
            <h2 className="mt-3 text-4xl">{today.title}</h2>
            <p className="mt-2 text-sm text-muted-foreground">
              {today.focus} · Phase {phase.number}: {phase.name}
              {today.deload ? " · Deload week" : ""}
            </p>
            <div className="mt-4 flex items-center gap-4 text-sm font-semibold">
              {today.minutes > 0 ? (
                <span className="flex items-center gap-1.5">
                  <Clock className="size-4 text-primary" aria-hidden /> about {today.minutes} min
                </span>
              ) : null}
              {today.items.length > 0 ? (
                <span>
                  {today.items.length} {today.items.length === 1 ? "exercise" : "exercises"}
                </span>
              ) : null}
              <ArrowRight className="ml-auto size-5 text-primary transition-transform group-hover:translate-x-1" aria-hidden />
            </div>
          </div>
        </Link>
      </section>

      <section className="rounded-xl border bg-card p-5 md:p-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow">Your progress</p>
            <h2 className="mt-2 text-4xl md:text-5xl">
              {doneCount} <span className="text-muted-foreground">/ {TOTAL_DAYS} days done</span>
            </h2>
          </div>
          <ul className="flex flex-wrap gap-x-4 gap-y-1 text-xs font-semibold text-muted-foreground">
            {(["strength", "cardio", "intervals", "recovery", "rest"] as const).map((k) => (
              <li key={k} className="flex items-center gap-1.5">
                <span className={cn("size-2.5 rounded-full", kindDot[k])} aria-hidden />
                {kindLabel[k]}
              </li>
            ))}
          </ul>
        </div>
        <ol className="mt-6 grid grid-cols-7 gap-1.5 sm:grid-cols-[repeat(15,minmax(0,1fr))]">
          {program.map((d) => {
            const done = isDone(d.day);
            return (
              <li key={d.day}>
                <Link
                  to="/day/$day"
                  params={{ day: String(d.day) }}
                  aria-label={`Day ${d.day}: ${d.title}${done ? ", done" : ""}`}
                  className={cn(
                    "relative flex aspect-square items-center justify-center rounded-md border text-xs font-bold transition-colors hover:border-primary",
                    done ? "border-transparent bg-ember text-primary-foreground" : "bg-secondary text-muted-foreground",
                    d.day === today.day && !done && "border-primary text-foreground",
                  )}
                >
                  {done ? <Check className="size-4" aria-hidden /> : d.day}
                  {!done ? (
                    <span className={cn("absolute bottom-1 size-1.5 rounded-full", kindDot[d.kind])} aria-hidden />
                  ) : null}
                </Link>
              </li>
            );
          })}
        </ol>
      </section>

      <section className="py-14">
        <p className="eyebrow">How the 75 days are built</p>
        <h2 className="mt-2 text-4xl md:text-5xl">Three phases, each harder than the last</h2>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {phases.map((p) => (
            <article key={p.number} className="rounded-xl border bg-card p-6">
              <p className="font-display text-6xl text-ember">0{p.number}</p>
              <h3 className="mt-3 text-2xl">{p.name}</h3>
              <p className="mt-1 text-xs font-bold uppercase tracking-wider text-muted-foreground">
                Days {p.startDay}–{p.endDay}
              </p>
              <p className="mt-4 text-sm">{p.goal}</p>
              <ul className="mt-4 space-y-2 border-t pt-4 text-sm text-muted-foreground">
                <li>{p.lifting}</li>
                <li>{p.rest}</li>
                <li>{p.cardio}</li>
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section className="grid gap-4 pb-14 md:grid-cols-3">
        {[
          {
            icon: Target,
            title: "See the exact form",
            body: "Each move is drawn in its start and finish position, with the working muscles highlighted, and broken into four steps.",
          },
          {
            icon: TriangleAlert,
            title: "Skip the usual mistakes",
            body: "Half squats, swinging pulldowns, sagging planks. Every guide lists what goes wrong most often and the cue that fixes it.",
          },
          {
            icon: Zap,
            title: "Make every rep count",
            body: "Tempo, pauses and when to add weight. Small changes that make the same exercise do more for you.",
          },
        ].map((f) => (
          <article key={f.title} className="rounded-xl border p-6">
            <f.icon className="size-6 text-primary" aria-hidden />
            <h3 className="mt-4 text-2xl">{f.title}</h3>
            <p className="mt-2 text-sm text-muted-foreground">{f.body}</p>
          </article>
        ))}
      </section>

      <section className="mb-6 rounded-xl border border-primary/30 bg-accent/40 p-6 md:p-8">
        <p className="eyebrow">The honest part</p>
        <h2 className="mt-2 text-3xl md:text-4xl">Training shapes you. Food decides the scale.</h2>
        <p className="mt-4 max-w-3xl text-muted-foreground">
          A safe pace is 0.5–1 kg a week, so 3–8 kg over 75 days is realistic if you also eat a little less than you
          burn and get enough protein. Exercise on its own usually moves the scale by only 1–1.5 kg. The lifting in
          this plan is what makes sure the weight you lose is fat, not muscle.
        </p>
        <Button asChild variant="link" className="mt-3 h-auto p-0 text-base font-bold">
          <Link to="/guide">
            Read the food, sleep and safety guide <ArrowRight />
          </Link>
        </Button>
      </section>
    </div>
  );
}
