import { type Entry, type Save, validate, sports, splitEntry } from "./game";
export function readActivities(text: string, s: Save) {
  text = text.replace(/^\uFEFF/, "").trim();
  const csv = () => {
    const [head, ...lines] = text.split(/\r?\n/);
    const sep = head.includes(";") ? ";" : ",";
    if (head.split(sep).join(",") !== "day,sport,minutes,at")
      throw Error("Oczekiwany nagłówek day,sport,minutes,at");
    return lines.map((row, i) => {
      const parts = row.split(sep).map((x) => x.trim());
      if (
        parts.length !== 4 ||
        !/^\d+$/.test(parts[1]) ||
        !/^\d+$/.test(parts[2])
      )
        throw Error("Niepoprawny wiersz " + (i + 2));
      return {
        day: parts[0],
        sport: +parts[1],
        minutes: +parts[2],
        at: parts[3],
      };
    });
  };
  const rows: Entry[] = text.startsWith("[") ? JSON.parse(text) : csv();
  if (rows.length > 10000) throw Error("Maksymalnie 10 000 wpisów.");
  const id = (e: Entry) => JSON.stringify([e.day, e.sport, e.minutes, e.at]);
  const seen = new Set(s.entries.map(id)),
    added: Entry[] = [];
  for (const [i, row] of rows.entries()) {
    if (
      !row ||
      !Number.isInteger(row.sport) ||
      !sports[row.sport] ||
      !row.at ||
      typeof row.day !== "string" ||
      !Number.isInteger(row.minutes)
    )
      throw Error("Niepoprawny wpis " + (i + 1));
    const { day, minutes, sport, at } = row;
    for (const part of splitEntry({ day, minutes, sport, at }))
      if (!seen.has(id(part))) {
        added.push(part);
        seen.add(id(part));
      }
  }
  return validate({ ...s, entries: [...s.entries, ...added] }).entries.slice(
    s.entries.length,
  );
}
