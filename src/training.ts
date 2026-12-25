export const units = ["kg łącznie", "kg na hantel", "masa ciała"];
export type Exercise = { name: string; unit: number };
export type Plan = { name: string; exercises: Exercise[] };
export type Lift = Exercise & {
  reps: number;
  kg: number;
  warm: boolean;
  scale: "RIR" | "RPE";
  rating: number | null;
};
export type Session = { name: string; sets: Lift[] };
export type Draft = Session & {
  day: string;
  at: string;
  started: number;
  until: number;
  exercises: Exercise[];
};
export type Journal = {
  plans: Plan[];
  draft?: Draft;
  rest: number;
  paused: boolean;
};
export const standard = (): Journal => ({
  rest: 90,
  paused: false,
  plans: [
    [
      "A · Klatka i triceps",
      "Wyciskanie hantli na ławce poziomej",
      "Wyciskanie hantli na skosie",
      "Rozpiętki na maszynie",
      "Wyciskanie hantli wąsko",
    ],
    [
      "B · Plecy i biceps",
      "Ściąganie drążka",
      "Wiosłowanie sztangą",
      "Wiosłowanie na wyciągu",
      "Wiosłowanie hantlami",
      "Face pull",
      "Uginanie ramion ze sztangą łamaną",
    ],
    [
      "C · Barki i brzuch",
      "Unoszenie hantli bokiem",
      "Odwrotne rozpiętki z hantlami",
      "Wiosłowanie hantlami do klatki",
      "Rotacja zewnętrzna",
      "Spięcia na maszynie",
      "Unoszenie kolan w zwisie",
    ],
  ].map(([name, ...list]) => ({
    name,
    exercises: list.map((name) => ({
      name,
      unit: name.includes("hantl") ? 1 : name.includes("zwisie") ? 2 : 0,
    })),
  })),
});
function requireValid(value: unknown): asserts value {
  if (!value)
    throw Error(
      "Sprawdź nazwę, ćwiczenia, ciężar, powtórzenia i ocenę wysiłku.",
    );
}
const label = (v: string) =>
  typeof v === "string" && v.trim().length > 0 && v.length <= 80;
const integer = (n: number, max: number) =>
  Number.isInteger(n) && n >= 0 && n <= max;
export const key = (e: Exercise) =>
  e.name.trim().toLocaleLowerCase("pl") + "|" + e.unit;
function ex(e: Exercise) {
  requireValid(label(e.name) && integer(e.unit, 2));
  return { name: e.name.trim(), unit: e.unit };
}
export function plan(p: Plan): Plan {
  requireValid(
    label(p.name) &&
      Array.isArray(p.exercises) &&
      p.exercises.length > 0 &&
      p.exercises.length <= 80,
  );
  const exercises = p.exercises.map(ex);
  requireValid(new Set(exercises.map(key)).size === exercises.length);
  return { name: p.name.trim(), exercises };
}
export function session(w: Session, draft = false): Session {
  requireValid(
    label(w.name) &&
      Array.isArray(w.sets) &&
      (draft || w.sets.length) &&
      w.sets.length <= 500,
  );
  return {
    name: w.name.trim(),
    sets: w.sets.map((l) => {
      requireValid(
        integer(l.reps, 9999) &&
          l.reps > 0 &&
          Number.isFinite(l.kg) &&
          l.kg >= 0 &&
          l.kg <= 5000 &&
          (l.unit !== 2 || l.kg === 0) &&
          typeof l.warm === "boolean" &&
          ["RPE", "RIR"].includes(l.scale) &&
          (l.rating === null ||
            (Number.isFinite(l.rating) &&
              l.rating >= (l.scale === "RPE" ? 1 : 0) &&
              l.rating <= 10)),
      );
      return {
        ...ex(l),
        reps: l.reps,
        kg: l.kg,
        warm: l.warm,
        scale: l.scale,
        rating: l.rating,
      };
    }),
  };
}
export function minute(at: string) {
  if (typeof at !== "string" || !/^([01]\d|2[0-3]):[0-5]\d$/.test(at))
    throw Error("Nieprawidłowa godzina.");
  return Number(at.slice(0, 2)) * 60 + Number(at.slice(3));
}
export function journal(j: Journal, valid: (d: string) => boolean): Journal {
  requireValid(
    integer(j.rest, 3600) &&
      typeof j.paused === "boolean" &&
      Array.isArray(j.plans) &&
      j.plans.length <= 100,
  );
  const plans = j.plans.map(plan);
  requireValid(
    new Set(plans.map((p) => p.name.toLocaleLowerCase("pl"))).size ===
      plans.length,
  );
  const d = j.draft;
  let draft: Draft | undefined;
  if (d !== undefined) {
    requireValid(
      valid(d.day) &&
        integer(d.started, Number.MAX_SAFE_INTEGER) &&
        integer(d.until, Number.MAX_SAFE_INTEGER),
    );
    minute(d.at);
    draft = {
      ...plan(d),
      ...session(d, true),
      day: d.day,
      at: d.at,
      started: d.started,
      until: d.until,
    };
    requireValid(
      draft.sets.every((l) => d.exercises.some((e) => key(e) === key(l))),
    );
  }
  return { rest: j.rest, paused: j.paused, plans, draft };
}
export function best(sets: Lift[], x: Lift) {
  const valid = sets.filter((l) => !l.warm && key(l) === key(x));
  return {
    kg: Math.max(
      -1,
      ...valid.filter((l) => l.reps === x.reps).map((l) => l.kg),
    ),
    reps: Math.max(0, ...valid.filter((l) => l.kg === x.kg).map((l) => l.reps)),
  };
}
export function timer(until: number, now: number) {
  const n = Math.max(0, Math.ceil((until - now) / 1000));
  return Math.floor(n / 60) + ":" + String(n % 60).padStart(2, "0");
}
