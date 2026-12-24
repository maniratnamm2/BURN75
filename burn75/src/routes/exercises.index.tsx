import { createFileRoute, Link } from "@tanstack/react-router";

import { ExerciseFigure } from "@/components/ExerciseFigure";
import { exercises, type ExerciseCategory } from "@/data/exercises";
import { cn } from "@/lib/utils";

const categories: ExerciseCategory[] = ["Lower body", "Push", "Pull", "Core", "Conditioning"];

export const Route = createFileRoute("/exercises/")({
  validateSearch: (search: Record<string, unknown>): { type?: string } => {
    const type = search["type"];
    return typeof type === "string" && type ? { type } : {};
  },
  head: () => ({
    meta: [
      { title: "Exercise guides — Burn75" },
      {
        name: "description",
        content:
          "25 illustrated gym exercises with step-by-step form, the most common mistakes and how to make each one more effective.",
      },
      { property: "og:title", content: "Exercise guides — Burn75" },
      {
        property: "og:description",
        content: "Illustrated form guides for every exercise in the 75-day plan.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ExercisesPage,
});

function ExercisesPage() {
  const { type } = Route.useSearch();
  const active = categories.find((c) => c === type);
  const list = active ? exercises.filter((e) => e.category === active) : exercises;
  const chip =
    "rounded-full border px-4 py-1.5 text-sm font-semibold transition-colors hover:border-primary/70";

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <p className="eyebrow">Exercise library</p>
      <h1 className="mt-3 text-5xl md:text-7xl">Every move, done right</h1>
      <p className="mt-4 max-w-2xl text-muted-foreground">
        All 25 exercises used in the plan. Each guide shows the start and finish position, the mistakes people make
        most, and how to get more from it.
      </p>

      <div className="mt-8 flex flex-wrap gap-2">
        <Link to="/exercises" search={{}} className={cn(chip, !active && "border-primary bg-primary text-primary-foreground")}>
          All
        </Link>
        {categories.map((c) => (
          <Link
            key={c}
            to="/exercises"
            search={{ type: c }}
            className={cn(chip, active === c && "border-primary bg-primary text-primary-foreground")}
          >
            {c}
          </Link>
        ))}
      </div>

      <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((e, i) => (
          <li key={e.slug}>
            <Link
              to="/exercises/$slug"
              params={{ slug: e.slug }}
              className="group block h-full overflow-hidden rounded-xl border bg-card transition-colors hover:border-primary/70"
            >
              <ExerciseFigure slug={e.slug} name={e.name} priority={i < 3} className="rounded-none border-0" />
              <div className="p-4">
                <p className="text-xs font-bold uppercase tracking-wider text-primary">{e.category}</p>
                <h2 className="mt-1.5 text-2xl">{e.name}</h2>
                <p className="mt-2 text-sm text-muted-foreground">{e.muscles.join(" · ")}</p>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
