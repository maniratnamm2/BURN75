import { Link } from "@tanstack/react-router";
import { BookOpen, CalendarDays, Dumbbell, Flame } from "lucide-react";

const links = [
  { to: "/", label: "Today", icon: Flame, exact: true },
  { to: "/plan", label: "75-day plan", icon: CalendarDays, exact: false },
  { to: "/exercises", label: "Exercises", icon: Dumbbell, exact: false },
  { to: "/guide", label: "Guide", icon: BookOpen, exact: false },
] as const;

export function SiteHeader() {
  return (
    <>
      <header className="sticky top-0 z-40 border-b bg-background/85 backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4">
          <Link to="/" className="font-display text-2xl tracking-wide">
            BURN<span className="text-ember">75</span>
          </Link>
          <nav aria-label="Main" className="hidden items-center gap-1 md:flex">
            {links.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                activeOptions={{ exact: l.exact }}
                className="rounded-md px-3 py-1.5 text-sm font-semibold text-muted-foreground transition-colors hover:text-foreground data-[status=active]:bg-secondary data-[status=active]:text-foreground"
              >
                {l.label}
              </Link>
            ))}
          </nav>
        </div>
      </header>
      <nav
        aria-label="Main"
        className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-4 border-t bg-background/95 backdrop-blur-md md:hidden"
      >
        {links.map((l) => (
          <Link
            key={l.to}
            to={l.to}
            activeOptions={{ exact: l.exact }}
            className="flex flex-col items-center gap-1 py-2.5 text-[0.68rem] font-semibold text-muted-foreground data-[status=active]:text-primary"
          >
            <l.icon className="size-5" aria-hidden />
            {l.label}
          </Link>
        ))}
      </nav>
    </>
  );
}
