import { describe, expect, it } from "vitest";

import { exercises } from "@/data/exercises";
import { DELOAD_WEEK, nextDay, phaseForDay, program, TOTAL_DAYS, weeks } from "@/data/program";

describe("75-day programme", () => {
  it("has exactly 75 days numbered 1 to 75", () => {
    expect(program).toHaveLength(75);
    expect(program.map((d) => d.day)).toEqual(Array.from({ length: 75 }, (_, i) => i + 1));
    expect(TOTAL_DAYS).toBe(75);
  });

  it("splits into three phases: days 1-25, 26-50 and 51-75", () => {
    expect(phaseForDay(25).number).toBe(1);
    expect(phaseForDay(26).number).toBe(2);
    expect(phaseForDay(50).number).toBe(2);
    expect(phaseForDay(51).number).toBe(3);
    expect(phaseForDay(75).number).toBe(3);
  });

  it("gives every full week 3 strength sessions and 1 full rest day", () => {
    for (const week of weeks().filter((w) => w.length === 7)) {
      expect(week.filter((d) => d.kind === "strength")).toHaveLength(3);
      expect(week.filter((d) => d.kind === "rest")).toHaveLength(1);
    }
  });

  it("never puts strength sessions on back-to-back days", () => {
    for (let i = 1; i < program.length; i++) {
      const both = program[i]?.kind === "strength" && program[i - 1]?.kind === "strength";
      expect(both).toBe(false);
    }
  });

  it("makes week 6 a deload: fewer sets and no intervals", () => {
    const deload = program.filter((d) => d.week === DELOAD_WEEK);
    expect(deload.every((d) => d.deload)).toBe(true);
    expect(deload.some((d) => d.kind === "intervals")).toBe(false);
    const sets = (week: number) =>
      program
        .filter((d) => d.week === week && d.kind === "strength")
        .flatMap((d) => d.items)
        .reduce((n, i) => n + i.sets, 0);
    expect(sets(6)).toBeLessThan(sets(5) * 0.7);
  });

  it("keeps phase 1 free of intervals and adds them from phase 2", () => {
    expect(program.filter((d) => d.phase === 1).some((d) => d.kind === "intervals")).toBe(false);
    expect(program.filter((d) => d.phase === 2).some((d) => d.kind === "intervals")).toBe(true);
  });

  it("reaches at least 150 cardio minutes in every full week outside the deload", () => {
    for (const week of weeks().filter((w) => w.length === 7 && !w[0]?.deload)) {
      const minutes = week.reduce((n, d) => n + d.cardioMinutes, 0);
      expect(minutes).toBeGreaterThanOrEqual(150);
    }
  });

  it("uses every exercise in the library at least once", () => {
    const used = new Set(program.flatMap((d) => d.items.map((i) => i.slug)));
    for (const e of exercises) expect(used.has(e.slug)).toBe(true);
  });

  it("gives every exercise at least 3 common mistakes with a fix", () => {
    for (const e of exercises) {
      expect(e.mistakes.length).toBeGreaterThanOrEqual(3);
      expect(e.mistakes.every((m) => m.fix.length > 0)).toBe(true);
    }
  });

  it("picks the first unfinished day as the next workout", () => {
    expect(nextDay(new Set()).day).toBe(1);
    expect(nextDay(new Set([1, 2, 4])).day).toBe(3);
  });
});
