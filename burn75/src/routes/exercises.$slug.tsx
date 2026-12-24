import { createFileRoute, Link, notFound, type ErrorComponentProps } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, Check, X, Zap } from "lucide-react";

import { ExerciseFigure } from "@/components/ExerciseFigure";
import { Button } from "@/components/ui/button";
import { exerciseBySlug, exercises } from "@/data/exercises";

export const Route = createFileRoute("/exercises/$slug")({
  loader: ({ params }) => {
    const exercise = exerciseBySlug.get(params.slug);
    if (!exercise) throw notFound();
    return { exercise };
  },
  head: ({ loaderData }) => {
    const e = loaderData?.exercise;
    const title = e ? `${e.name}: form, mistakes and tips — Burn75` : "Exercise not found — Burn75";
    const description = e ? e.summary : "This exercise is not in the library.";
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "article" },
        { name: "twitter:card", content: "summary_large_image" },
        ...(e ? [] : [{ name: "robots", content: "noindex" }]),
      ],
    };
  },
  component: ExercisePage,
  notFoundComponent: () => (
    <div className="mx-auto max-w-xl px-4 py-24 text-center">
      <h1 className="text-5xl">Exercise not found</h1>
      <Button asChild className="mt-6">
        <Link to="/exercises">Back to all exercises</Link>
      </Button>
    </div>
  ),
  errorComponent: ({ error }: ErrorComponentProps) => (
    <div className="mx-auto max-w-xl px-4 py-24 text-center">
      <h1 className="text-4xl">This guide didn't load</h1>
      <p className="mt-4 text-muted-foreground">{error instanceof Error ? error.message : "Please try again."}</p>
    </div>
  ),
});

const singleFigure = new Set(["plank", "farmers-carry", "incline-walk", "bike-intervals"]);

function ExercisePage() {
  const { exercise } = Route.useLoaderData();
  const index = exercises.findIndex((e) => e.slug === exercise.slug);
  const prev = exercises[index - 1];
  const next = exercises[index + 1];

  return (
    <article className="mx-auto max-w-5xl px-4 py-8">
      <Link
        to="/exercises"
        className="inline-flex items-center gap-1.5 text-sm font-semibold text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft className="size-4" aria-hidden /> All exercises
      </Link>

      <header className="mt-6">
        <p className="eyebrow">
          {exercise.category} · {exercise.equipment}
        </p>
        <h1 className="mt-3 text-5xl md:text-7xl">{exercise.name}</h1>
        <p className="mt-4 max-w-3xl text-lg text-muted-foreground">{exercise.summary}</p>
        <ul className="mt-5 flex flex-wrap gap-2">
          {exercise.muscles.map((m) => (
            <li key={m} className="rounded-full border border-primary/40 px-3 py-1 text-xs font-bold text-primary">
              {m}
            </li>
          ))}
        </ul>
      </header>

      <figure className="mt-8">
        <ExerciseFigure slug={exercise.slug} name={exercise.name} priority />
        <figcaption className="mt-2 text-xs text-muted-foreground">
          {singleFigure.has(exercise.slug)
            ? "Correct position mid-exercise."
            : "Start position on the left, finish on the right."}{" "}
          Working muscles are highlighted in orange.
        </figcaption>
      </figure>

      <section className="mt-10">
        <h2 className="text-3xl md:text-4xl">How to do it</h2>
        <ol className="mt-5 grid gap-3 md:grid-cols-2">
          {exercise.steps.map((step, i) => (
            <li key={step} className="flex gap-4 rounded-lg border bg-card p-4">
              <span className="font-display text-4xl leading-none text-ember">{i + 1}</span>
              <p className="text-sm">{step}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="mt-10">
        <h2 className="text-3xl md:text-4xl">Mistakes people make</h2>
        <ul className="mt-5 space-y-3">
          {exercise.mistakes.map((m) => (
            <li key={m.mistake} className="grid gap-3 rounded-lg border bg-card p-4 md:grid-cols-2">
              <p className="flex gap-2.5 text-sm font-semibold">
                <X className="mt-0.5 size-4 shrink-0 text-destructive" aria-label="Mistake" />
                {m.mistake}
              </p>
              <p className="flex gap-2.5 text-sm text-muted-foreground">
                <Check className="mt-0.5 size-4 shrink-0 text-success" aria-label="Fix" />
                {m.fix}
              </p>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-10 rounded-xl border border-primary/30 bg-accent/40 p-6">
        <h2 className="text-3xl md:text-4xl">Make it more effective</h2>
        <ul className="mt-5 space-y-3">
          {exercise.boosts.map((b) => (
            <li key={b} className="flex gap-2.5 text-sm">
              <Zap className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden />
              {b}
            </li>
          ))}
        </ul>
        {exercise.easier ? (
          <p className="mt-5 border-t border-primary/20 pt-4 text-sm">
            <span className="font-bold">Too hard right now? </span>
            <span className="text-muted-foreground">{exercise.easier}</span>
          </p>
        ) : null}
      </section>

      <nav aria-label="Exercises" className="mt-8 flex justify-between gap-3">
        {prev ? (
          <Button asChild variant="ghost">
            <Link to="/exercises/$slug" params={{ slug: prev.slug }}>
              <ArrowLeft /> {prev.name}
            </Link>
          </Button>
        ) : (
          <span />
        )}
        {next ? (
          <Button asChild variant="ghost">
            <Link to="/exercises/$slug" params={{ slug: next.slug }}>
              {next.name} <ArrowRight />
            </Link>
          </Button>
        ) : null}
      </nav>
    </article>
  );
}
