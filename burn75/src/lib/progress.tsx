import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";

interface ProgressValue {
  completed: ReadonlySet<number>;
  isDone: (day: number) => boolean;
  toggle: (day: number) => void;
}

const ProgressContext = createContext<ProgressValue | null>(null);

export function ProgressProvider({ children }: { children: ReactNode }) {
  const [completed, setCompleted] = useState<ReadonlySet<number>>(() => new Set());

  const toggle = useCallback((day: number) => {
    setCompleted((prev) => {
      const next = new Set(prev);
      if (next.has(day)) next.delete(day);
      else next.add(day);
      return next;
    });
  }, []);

  const value = useMemo<ProgressValue>(
    () => ({ completed, isDone: (day) => completed.has(day), toggle }),
    [completed, toggle],
  );

  return <ProgressContext.Provider value={value}>{children}</ProgressContext.Provider>;
}

export function useProgress(): ProgressValue {
  const value = useContext(ProgressContext);
  if (!value) throw new Error("useProgress must be used inside ProgressProvider");
  return value;
}
