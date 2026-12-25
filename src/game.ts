export const sports = [
  "Trening siłowy",
  "Bieganie",
  "Spacer",
  "Rower",
  "Pływanie",
  "Mobilność",
  "Inna aktywność",
];
export type Entry = { day: string; sport: number; minutes: number };
export type Save = {
  version: 1;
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
  return { version: 1, start: today(zone), zone, entries: [], rev: 0 };
}
export function validate(data: unknown): Save {
  const s = data as Save;
  if (
    s.version !== 1 ||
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
  const keys = new Set<string>(),
    totals = new Map<string, number>();
  const entries = s.entries.map(({ day, sport, minutes }) => {
    const key = day + "/" + sport,
      total = (totals.get(day) || 0) + minutes;
    if (
      !valid(day) ||
      day < shift(s.start, -14) ||
      !Number.isInteger(sport) ||
      !sports[sport] ||
      keys.has(key) ||
      !Number.isInteger(minutes) ||
      minutes < 1 ||
      total > 1440
    )
      throw Error("Sprawdź datę, rodzaj i sumę minut w dniu.");
    totals.set(day, total);
    keys.add(key);
    return { day, sport, minutes };
  });
  return { version: 1, start: s.start, rev: s.rev, zone: s.zone, entries };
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
