import { createFileRoute } from "@tanstack/react-router";

import { guideSections, sources } from "@/data/guide";

export const Route = createFileRoute("/guide")({
  head: () => ({
    meta: [
      { title: "Food, sleep and safety guide — Burn75" },
      {
        name: "description",
        content:
          "The research behind the 75-day plan: how much to lift and walk, what to eat, how much weight loss to expect, and how to stay safe.",
      },
      { property: "og:title", content: "Food, sleep and safety guide — Burn75" },
      {
        property: "og:description",
        content: "The evidence behind the plan, with sources: training, food, sleep, realistic results and safety.",
      },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: GuidePage,
});

function GuidePage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-10">
      <p className="eyebrow">The research</p>
      <h1 className="mt-3 text-5xl md:text-7xl">What makes it work</h1>
      <p className="mt-4 max-w-2xl text-muted-foreground">
        The plan follows published guidance on training for fat loss. Each point links to where it comes from. This is
        general information, not medical advice.
      </p>

      {guideSections.map((section) => (
        <section key={section.title} className="mt-12">
          <h2 className="border-b pb-3 text-3xl md:text-4xl">{section.title}</h2>
          <ul className="mt-5 space-y-4">
            {section.points.map((p) => (
              <li key={p.text} className="flex gap-3">
                <span className="mt-2 size-1.5 shrink-0 rounded-full bg-primary" aria-hidden />
                <p>
                  {p.text}{" "}
                  {p.sources?.map((n) => (
                    <a
                      key={n}
                      href={`#source-${n}`}
                      className="ml-0.5 align-super text-xs font-bold text-primary hover:underline"
                    >
                      [{n}]
                    </a>
                  ))}
                </p>
              </li>
            ))}
          </ul>
        </section>
      ))}

      <section className="mt-14">
        <h2 className="border-b pb-3 text-3xl md:text-4xl">Sources</h2>
        <ol className="mt-5 space-y-2 text-sm text-muted-foreground">
          {sources.map((s, i) => (
            <li key={s.url} id={`source-${i + 1}`} className="flex scroll-mt-20 gap-2">
              <span className="w-6 shrink-0 font-bold text-foreground">{i + 1}.</span>
              <a href={s.url} target="_blank" rel="noreferrer" className="hover:text-primary hover:underline">
                {s.label}
              </a>
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}
