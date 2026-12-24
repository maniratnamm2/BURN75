import { exerciseImage } from "@/data/exercise-images";
import { cn } from "@/lib/utils";

interface Props {
  slug: string;
  name: string;
  className?: string;
  priority?: boolean;
}

export function ExerciseFigure({ slug, name, className, priority = false }: Props) {
  const src = exerciseImage(slug);
  return (
    <div className={cn("aspect-[3/2] overflow-hidden rounded-lg border bg-card", className)}>
      {src ? (
        <img
          src={src}
          alt={`How to do the ${name} with correct form`}
          width={1536}
          height={1024}
          loading={priority ? "eager" : "lazy"}
          fetchPriority={priority ? "high" : "auto"}
          className="h-full w-full object-cover"
        />
      ) : null}
    </div>
  );
}
