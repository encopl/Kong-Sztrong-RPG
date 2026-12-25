import {
  standard,
  journal,
  session,
  minute,
  type Session,
  type Journal,
} from "./training";
export const sports = [
  "Trening siłowy",
  "Bieganie",
  "Spacer",
  "Rower",
  "Pływanie",
  "Mobilność",
  "Inna aktywność",
];
export type Entry = {
  day: string;
  sport: number;
  minutes: number;
  at?: string;
  workout?: Session;
};
export type Save = {
  version: 1 | 2;
  journal?: Journal;
  start: string;
  zone: string;
  entries: Entry[];
  rev: number;
};
export const today = (zone: string) =>
  new Intl.DateTimeFormat("sv-SE", { timeZone: zone }).format(new Date());
const DAY = 86400000;
export const shift = (day: string, n: number) =>
  new Date(Date.parse(day) + n * DAY).toISOString().slice(0, 10);
export function fresh(): Save {
  const zone = Intl.DateTimeFormat().resolvedOptions().timeZone || "UTC";
  return {
    version: 2,
    journal: standard(),
    start: today(zone),
    zone,
    entries: [],
    rev: 0,
  };
}
export function validate(data: unknown): Save {
  const s = data as Save;
  if (
    (s.version !== 1 && s.version !== 2) ||
    typeof s.zone !== "string" ||
    !Number.isSafeInteger(s.rev) ||
    s.rev < 0 ||
    !Array.isArray(s.entries) ||
    s.entries.length > 30000
  )
    throw Error("Nieobsługiwana kopia");
  const now = today(s.zone);
  const valid = (d: string) =>
    typeof d === "string" &&
    /^\d{4}-\d\d-\d\d$/.test(d) &&
    d >= "2000-01-01" &&
    d <= now &&
    shift(d, 0) === d;
  if (!valid(s.start)) throw Error("Błędny dzień rozpoczęcia");
  const days = new Map<string, Entry[]>();
  const entries = s.entries.map(({ day, sport, minutes, at, workout }) => {
    if (
      !valid(day) ||
      day < shift(s.start, -14) ||
      !Number.isInteger(sport) ||
      !sports[sport] ||
      !Number.isInteger(minutes) ||
      minutes < 1 ||
      minutes > 1440
    )
      throw Error("Sprawdź datę, rodzaj i liczbę minut.");
    const list = days.get(day) || [];
    const start = at === undefined ? undefined : minute(at);
    if (start !== undefined && start + minutes > 1440)
      throw Error("Podziel wpis o północy na dwa dni.");
    if (
      list.some(
        (x) => x.sport === sport && (x.at === undefined || start === undefined),
      )
    )
      throw Error(
        "Istnieje już suma dzienna dla tego sportu. Uzupełnij godziny lub edytuj istniejący wpis.",
      );
    if (
      start !== undefined &&
      list.some(
        (x) =>
          x.at !== undefined &&
          start < minute(x.at) + x.minutes &&
          start + minutes > minute(x.at),
      )
    )
      throw Error(
        "Godziny nakładają się na zapisany trening. Popraw czas albo edytuj wcześniejszy wpis.",
      );
    if (list.reduce((t, e) => t + e.minutes, minutes) > 1440)
      throw Error("Za dużo minut w dniu.");
    if (workout !== undefined && sport !== 0)
      throw Error("Serie wymagają treningu siłowego.");
    const item = {
      day,
      sport,
      minutes,
      at,
      workout: workout === undefined ? undefined : session(workout),
    };
    list.push(item);
    days.set(day, list);
    return item;
  });
  return {
    version: 2,
    journal: s.version === 1 ? standard() : journal(s.journal!, valid),
    start: s.start,
    rev: s.rev,
    zone: s.zone,
    entries,
  };
}
const weights = [
  [7, 3, 0, 0, 0, 0],
  [0, 0, 6, 4, 0, 0],
  [0, 5, 5, 0, 0, 0],
  [0, 0, 5, 0, 5, 0],
  [0, 0, 0, 0, 5, 5],
  [0, 0, 0, 7, 0, 3],
  [1, 1, 1, 1, 1, 1],
];
export function statPoints(entries: Entry[], level: number) {
  const scores = Array(6).fill(0) as number[];
  const day = new Map<string, number>(),
    week = new Map<string, number>(),
    count = new Map<string, number>();
  for (const e of [...entries].sort(
    (a, b) =>
      (a.day + (a.at || "24:00")).localeCompare(b.day + (b.at || "24:00")) ||
      a.sport - b.sport,
  )) {
    const mon = shift(e.day, -((new Date(e.day).getUTCDay() + 6) % 7));
    const used = day.get(e.day) || 0,
      paid = week.get(mon) || 0;
    if (!used) count.set(mon, (count.get(mon) || 0) + 1);
    const value = (n: number) =>
      Math.floor(Math.min(2 * n, n + 30, n / 2 + 60, 105));
    const bonus = !used && count.get(mon) === 3 ? 15 : 0;
    const credit = Math.min(value(used + e.minutes) - value(used), 540 - paid);
    day.set(e.day, used + e.minutes);
    week.set(mon, Math.min(540, paid + bonus + credit));
    const w = weights[e.sport];
    w.forEach(
      (v, i) => (scores[i] += (credit * v) / w.reduce((a, b) => a + b)),
    );
  }
  const sum = scores.reduce((a, b) => a + b) || 1;
  const exact = scores.map((v) => (v * 2 * (level - 1)) / sum);
  const points = exact.map(Math.floor);
  const order = points
    .map((_, i) => i)
    .sort((a, b) => exact[b] - points[b] - (exact[a] - points[a]));
  const remaining = 2 * (level - 1) - points.reduce((a, b) => a + b, 0);
  for (let i = 0; i < remaining; i++) points[order[i]]++;
  return points;
}
export function progress(s: Save, now = today(s.zone)) {
  const days = new Map<string, number>();
  for (const e of s.entries)
    if (e.day <= now) days.set(e.day, (days.get(e.day) || 0) + e.minutes);
  let form = 50,
    rest = 0,
    xp = 0,
    weekly = 0,
    count = 0,
    minutes = 0;
  const history: { day: string; form: number; minutes: number }[] = [];
  const first = [s.start, ...days.keys()].sort()[0];
  for (let day = first; day <= now; day = shift(day, 1)) {
    if (new Date(day).getUTCDay() === 1) {
      weekly = 0;
      count = 0;
    }
    const m = days.get(day) || 0;
    if (m) {
      rest = 0;
      form = Math.min(100, form + 5);
      minutes += m;
      const award = Math.min(
        540 - weekly,
        Math.floor(Math.min(2 * m, m + 30, m / 2 + 60, 105)) +
          (++count === 3 ? 15 : 0),
      );
      weekly += award;
      xp += award;
    } else if (day !== now && ++rest > 2) form = Math.max(0, form - 2);
    history.push({ day, form, minutes: m });
  }
  const threshold = (n: number) => Math.ceil(70 * n + 1.5 * n * n);
  let level = 1;
  while (level < 120 && xp >= threshold(level)) level++;
  const base = threshold(level - 1),
    goal = threshold(level) - base;
  return {
    level,
    points: statPoints(
      s.entries.filter((e) => e.day <= now),
      level,
    ),
    form,
    rest,
    xp,
    goal,
    earned: level === 120 ? goal : xp - base,
    history,
    minutes,
    days: days.size,
  };
}

export const stages = [
  { min: 1, name: "Młody Kong", art: "Maluch ze złotym listkiem na mchu" },
  { min: 10, name: "Dziki Kong", art: "Młody goryl przemierza strumień" },
  {
    min: 25,
    name: "Kong Wojownik",
    art: "Kong ćwiczy gardę z bandażem na dłoni",
  },
  { min: 40, name: "Kong Alfa", art: "Dorosły Kong niesie pień na barkach" },
  {
    min: 55,
    name: "Kong Berserker",
    art: "Wojownik z czerwonymi znakami na twarzy",
  },
  { min: 70, name: "Kong Tytan", art: "Potężny goryl w wulkanicznym pancerzu" },
  {
    min: 90,
    name: "Pradawny Kong",
    art: "Siwobrody strażnik jadeitowej świątyni",
  },
  {
    min: 110,
    name: "Kong Sztrong",
    art: "Król tytanów w złotej koronie ponad chmurami",
  },
];
export function evolution(level: number) {
  const index = stages.filter((s) => s.min <= level).length - 1;
  return { index, current: stages[index], next: stages[index + 1] };
}

// A session crossing midnight yields two daily entries. Sets belong only to the first.
export function splitEntry(e: Entry): Entry[] {
  if (!e.at) return [e];
  const left = 1440 - minute(e.at);
  if (e.minutes <= left || e.minutes > 1440) return [e];
  return [
    { ...e, minutes: left },
    {
      sport: e.sport,
      day: shift(e.day, 1),
      at: "00:00",
      minutes: e.minutes - left,
    },
  ];
}
