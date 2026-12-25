import { it, expect } from "vitest";
import { validate, progress, shift, type Entry } from "./game";
import { session, plan, standard, timer, best, type Lift } from "./training";
import { readActivities } from "./import";
import { backup, restore } from "./store";
const day = "2026-01-05";
const e = { day, sport: 0, minutes: 60, at: "12:00" };
const old = {
  version: 1 as const,
  start: day,
  zone: "UTC",
  entries: [{ day, sport: 1, minutes: 30 }],
  rev: 7,
};
const s = validate({ ...old, entries: [] });
const lift: Lift = {
  name: "Wyciskanie",
  kg: 15,
  reps: 10,
  unit: 1,
  rating: 2,
  scale: "RIR",
  warm: false,
};
const run = (entries: Entry[]) =>
  progress(validate({ ...s, entries }), "2026-01-10");
it("imports v1 without changing progress", () => {
  const next = validate(old);
  expect(next.version).toBe(2);
  expect(next.journal?.plans).toHaveLength(3);
  expect(progress(old)).toEqual(progress(next));
});
it("restores encrypted v1 backup without changing XP", async () => {
  const file = new File([await backup(old, "test-haslo")], "v1.json");
  await expect(restore(file, "test-haslo")).resolves.toEqual(validate(old));
  await expect(restore(file, "zlehaslo")).rejects.toThrow();
});
it("v2 encrypted draft roundtrip", async () => {
  const j = standard();
  const draft = {
    ...j.plans[0],
    day,
    at: "12:00",
    sets: [{ ...lift, ...j.plans[0].exercises[0] }],
    started: 1,
    until: 3000,
  };
  const v = validate({ ...s, journal: { ...j, draft } });
  expect(progress(v).xp).toBe(0);
  const file = new File([await backup(v, "test-haslo")], "v2.json");
  expect(await restore(file, "test-haslo")).toEqual(v);
});
it("blocks overlapping sports", () =>
  expect(() => run([e, { ...e, sport: 2, at: "12:59" }])).toThrow(/nakładają/));
it("allows touching time ranges", () =>
  expect(run([e, { ...e, at: "13:00" }]).xp).toBe(105));
it("does not duplicate daily total", () =>
  expect(() => run([e, { ...e, at: undefined }])).toThrow());
it("rejects invalid clock", () =>
  expect(() => run([{ ...e, at: "23:61" }])).toThrow());
it("limits weekly gains", () =>
  expect(
    progress(
      {
        ...s,
        entries: Array.from({ length: 7 }, (_, i) => ({
          ...e,
          minutes: 100,
          day: shift(day, i),
        })),
      },
      shift(day, 6),
    ).xp,
  ).toBe(540));
it("same day after edit has one form bonus", () =>
  expect(run([e, { ...e, at: "14:30" }]).form).toBe(run([e]).form));
it("strength vs running changes points not XP", () => {
  const entries = Array.from({ length: 6 }, (_, i) => ({
    ...e,
    day: shift(day, i),
  }));
  const a = run(entries),
    b = run(entries.map((x) => ({ ...x, sport: 1 })));
  expect(a.xp).toBe(b.xp);
  expect(a.points[0]).toBeGreaterThan(b.points[0]);
  expect(a.points.reduce((x, y) => x + y)).toBe(2 * (a.level - 1));
});
it("warmups and total kg excluded from dumbbell PR", () =>
  expect(
    best(
      [lift, { ...lift, warm: true, kg: 45 }, { ...lift, unit: 0, kg: 30 }],
      lift,
    ),
  ).toEqual({ kg: 15, reps: 10 }));
it("zero RIR and decimal kg", () =>
  expect(
    session({ name: "A", sets: [{ ...lift, rating: 0, kg: 17.5 }] }).sets[0].kg,
  ).toBe(17.5));
it("invalid RPE", () =>
  expect(() =>
    session({ name: "A", sets: [{ ...lift, scale: "RPE", rating: 0 }] }),
  ).toThrow());
it("duplicate exercise", () =>
  expect(() => plan({ name: "B", exercises: [lift, lift] })).toThrow());
it("timer survives suspension", () => {
  expect(timer(91000, 1000)).toBe("1:30");
  expect(timer(91000, 200000)).toBe("0:00");
});
it("identical CSV and JSON imported only once", () => {
  const csv = "day,sport,minutes,at\n" + day + ",0,60,12:00";
  const rows = readActivities(csv, s);
  expect(rows).toHaveLength(1);
  for (let i = 0; i < 10; i++)
    expect(
      readActivities(JSON.stringify([e]), { ...s, entries: rows }),
    ).toHaveLength(0);
});
it("invalid batch leaves data alone", () => {
  expect(() =>
    readActivities(JSON.stringify([e, { ...e, minutes: 10 }]), s),
  ).toThrow();
  expect(s.entries).toHaveLength(0);
});
import { splitEntry } from "./game";
it("midnight split keeps a single set history", () => {
  const parts = splitEntry({
    ...e,
    at: "23:50",
    minutes: 30,
    workout: { name: "A", sets: [lift] },
  });
  expect(parts.map((x) => x.minutes)).toEqual([10, 20]);
  expect(parts.filter((x) => x.workout)).toHaveLength(1);
  expect(run(parts).xp).toBe(60);
});
it("import accepts midnight split exactly once", () => {
  const txt = JSON.stringify([{ ...e, at: "23:50", minutes: 30 }]);
  const entries = readActivities(txt, s);
  expect(entries).toHaveLength(2);
  expect(readActivities(txt, { ...s, entries })).toHaveLength(0);
});
