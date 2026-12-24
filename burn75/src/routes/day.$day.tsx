import { createFileRoute, Link, notFound, type ErrorComponentProps } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, Check, Clock, Lightbulb } from "lucide-react";
import { toast } from "sonner";

import { ExerciseFigure } from "@/components/ExerciseFigure";
import { kindLabel, kindText } from "@/components/kind";
import { Button } from "@/components/ui/button";
import { getExercise } from "@/data/exercises";
import { getDay, phaseForDay, TOTAL_DAYS } from "@/data/program";
import { useProgress } from "@/lib/progress";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/day/$day")({
  loader: ({ params }) => {
    const n = Number(params.day);
    const day = Number.isInteger(n) ? getDay(n) : undefined;
    if (!day) throw notFound();
    return { day };
  },
  head: ({ loaderData }) => {
    const d = loaderData?.day;
    const title = d ? `Day ${d.day}: ${d.title} — Burn75` : "Day not found — Burn75";
    const description = d
      ? `Day ${d.day} of 75: ${d.title}. ${d.focus}.`
      : "This day is not part of the 75-day plan.";
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "article" },
        { name: "twitter:card", content: "summary_large_image" },
        ...(d ? [] : [{ name: "robots", content: "noindex" }]),
      ],
    };
  },
  component: DayPage,
  notFoundComponent: () => (
    <div className="mx-auto max-w-xl px-4 py-24 text-center">
      <h1 className="text-5xl">No such day</h1>
      <p className="mt-4 text-muted-foreground">The plan runs from day 1 to day 75.</p>
      <Button asChild className="mt-6">
        <Link to="/plan">Back to the schedule</Link>
      </Button>
    </div>
  ),
  errorComponent: ({ error }: ErrorComponentProps) => (
    <div className="mx-auto max-w-xl px-4 py-24 text-center">
      <h1 className="text-4xl">This day didn't load</h1>
      <p className="mt-4 text-muted-foreground">{error instanceof Error ? error.message : "Please try again."}</p>
    </div>
  ),
});

function DayPage() {
  const { day } = Route.useLoaderData();
  const { isDone, toggle } = useProgress();
  const phase = phaseForDay(day.day);
  const done = isDone(day.day);

  return (
    <div className="mx-auto max-w-4xl px-4 py-8">
      <Link to="/plan" className="inline-flex items-center gap-1.5 text-sm font-semibold text-muted-foreground hover:text-foreground">
        <ArrowLeft className="size-4" aria-hidden /> All 75 days
      </Link>

      <header className="mt-6 flex flex-wrap items-end justify-between gap-6 border-b pb-6">
        <div>
          <p className="eyebrow">
            Day {day.day} of {TOTAL_DAYS} · Week {day.week} · Phase {phase.number}: {phase.name}
          </p>
          <h1 className="mt-3 text-5xl md:text-7xl">{day.title}</h1>
          <p className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm font-semibold">
            <span className={cn("uppercase tracking-wider", kindText[day.kind])}>{kindLabel[day.kind]}</span>
            <span className="text-muted-foreground">{day.focus}</span>
            {day.minutes > 0 ? (
              <span className="flex items-center gap-1.5 text-muted-foreground">
                <Clock className="size-4" aria-hidden /> about {day.minutes} min
              </span>
            ) : null}
            {day.deload ? <span className="rounded-full bg-secondary px-2.5 py-0.5 text-xs">Deload week</span> : null}
          </p>
        </div>
      </header>

      {day.tips.length > 0 ? (
        <ul className="mt-6 space-y-2 rounded-lg border border-primary/30 bg-accent/40 p-4 text-sm">
          {day.tips.map((tip) => (
            <li key={tip} className="flex gap-2.5">
              <Lightbulb className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden />
              <span>{tip}</span>
            </li>
          ))}
        </ul>
      ) : null}

      <ol className="mt-8 space-y-4">
        {day.items.map((item, i) => {
          const exercise = getExercise(item.slug);
          return (
            <li key={`${item.slug}-${i}`} className="overflow-hidden rounded-xl border bg-card sm:grid sm:grid-cols-[15rem_minmax(0,1fr)]">
              <Link to="/exercises/$slug" params={{ slug: exercise.slug }} aria-label={`${exercise.name} guide`}>
                <ExerciseFigure
                  slug={exercise.slug}
                  name={exercise.name}
                  priority={i === 0}
                  className="h-full rounded-none border-0"
                />
              </Link>
              <div className="p-5">
                <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                  {i + 1} of {day.items.length} · {exercise.category}
                </p>
                <h2 className="mt-1.5 text-3xl">{exercise.name}</h2>
                <dl className="mt-4 grid grid-cols-3 gap-3 text-sm">
                  <div>
                    <dt className="text-xs text-muted-foreground">Do</dt>
                    <dd className="font-bold">
                      {item.sets > 1 ? `${item.sets} × ` : ""}
                      {item.amount}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-muted-foreground">Rest</dt>
                    <dd className="font-bold">{item.rest}</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-muted-foreground">Effort</dt>
                    <dd className="font-bold">{item.effort}</dd>
                  </div>
                </dl>
                {item.note ? <p className="mt-3 text-sm text-muted-foreground">{item.note}</p> : null}
                <Link
                  to="/exercises/$slug"
                  params={{ slug: exercise.slug }}
                  className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-primary hover:underline"
                >
                  Form, mistakes and tips <ArrowRight className="size-4" aria-hidden />
                </Link>
              </div>
            </li>
          );
        })}
      </ol>

      <div className="mt-8 flex flex-col gap-3 rounded-xl border bg-card p-5 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-muted-foreground">
          {done ? "Nice work. This day is ticked off." : "Finished? Tick it off to move on to the next day."}
        </p>
        <Button
          size="lg"
          variant={done ? "outline" : "default"}
          className="h-12 px-6 text-base font-bold"
          onClick={() => {
            toggle(day.day);
            if (!done) toast.success(`Day ${day.day} done`);
          }}
        >
          <Check /> {done ? "Done — undo" : "Mark day as done"}
        </Button>
      </div>

      <nav aria-label="Days" className="mt-6 flex justify-between gap-3">
        {day.day > 1 ? (
          <Button asChild variant="ghost">
            <Link to="/day/$day" params={{ day: String(day.day - 1) }}>
              <ArrowLeft /> Day {day.day - 1}
            </Link>
          </Button>
        ) : (
          <span />
        )}
        {day.day < TOTAL_DAYS ? (
          <Button asChild variant="ghost">
            <Link to="/day/$day" params={{ day: String(day.day + 1) }}>
              Day {day.day + 1} <ArrowRight />
            </Link>
          </Button>
        ) : null}
      </nav>
    </div>
  );
}
