import { it, expect } from "vitest";
import { type Save, progress, validate, shift } from "./game";
const s: Save = {
  version: 1,
  start: "2026-01-05",
  zone: "UTC",
  rev: 0,
  entries: [],
};
const e = { day: s.start, minutes: 30, sport: 0 };
const game = { ...s, entries: [e] };
it("start", () => expect(progress(s, s.start).form).toBe(50));
it("one bonus per day", () =>
  expect(
    progress({ ...s, entries: [e, { ...e, sport: 1 }] }, s.start),
  ).toMatchObject({ form: 55, xp: 90 }));
it("two completed rest days", () =>
  expect(progress(game, shift(s.start, 3)).form).toBe(55));
it("third completed rest day", () =>
  expect(progress(game, shift(s.start, 4)).form).toBe(53));
it("floor and no idle", () =>
  expect(progress(game, "2026-05-01")).toMatchObject({ form: 0, xp: 60 }));
it("weekly limit", () =>
  expect(
    progress(
      {
        ...s,
        entries: Array.from({ length: 7 }, (_, i) => ({
          ...e,
          day: shift(s.start, i),
          minutes: 90,
        })),
      },
      "2026-01-11",
    ).xp,
  ).toBe(540));
it("year", () =>
  expect(
    progress(
      {
        ...s,
        entries: Array.from({ length: 364 }, (_, i) => ({
          ...e,
          day: shift(s.start, i),
          minutes: 90,
        })),
      },
      shift(s.start, 363),
    ),
  ).toMatchObject({ xp: 28080, level: 116, form: 100 }));
it("reject duplicates", () =>
  expect(() => validate({ ...s, entries: [e, e] })).toThrow());
it("reject corrupt data", () =>
  expect(() => validate({ ...s, version: 2 })).toThrow());
it("reject negative time", () =>
  expect(() => validate({ ...s, entries: [{ ...e, minutes: -1 }] })).toThrow());

import { evolution } from "./game";
it.each(
  [
    [1, 9],
    [10, 24],
    [25, 39],
    [40, 54],
    [55, 69],
    [70, 89],
    [90, 109],
    [110, 120],
  ].map(([low, high], index) => ({ low, high, index })),
)("portrait from $low through $high", ({ low, high, index }) => {
  for (let l = low; l <= high; l++) expect(evolution(l).index).toBe(index);
  expect(evolution(high).next?.min).toBe(high === 120 ? undefined : high + 1);
});
it("rest changes form without reversing evolution", () => {
  const data = {
    ...s,
    entries: Array.from({ length: 10 }, (_, i) => ({
      ...e,
      day: shift(s.start, i),
      minutes: 90,
    })),
  };
  const a = progress(data, shift(s.start, 9)),
    b = progress(data, shift(s.start, 100));
  expect(a.form).toBeGreaterThan(b.form);
  expect(evolution(a.level).index).toBe(1);
  expect(evolution(b.level)).toEqual(evolution(a.level));
});
