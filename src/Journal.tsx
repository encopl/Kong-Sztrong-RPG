import { useState, useEffect } from "react";
import {
  Dumbbell,
  PenLine,
  Plus,
  Clock3,
  Check,
  Trash2,
  Trophy,
} from "lucide-react";
import { splitEntry, type Save, type Entry, shift, progress } from "./game";
import {
  type Journal,
  type Lift,
  type Plan,
  type Exercise,
  units,
  key,
  best,
  timer,
} from "./training";
import { readActivities } from "./import";
import "./training.css";
const display = (l: Lift) =>
  (l.unit === 2 ? "" : l.kg + " kg × ") +
  l.reps +
  " powt." +
  (l.warm ? " · rozgrz." : "") +
  (l.rating === null ? "" : " · " + l.scale + " " + l.rating);
export function Summary({ sets }: { sets: Lift[] }) {
  return (
    <div>
      {sets.map((l, i) => (
        <div key={i} className="lift">
          <span>
            {l.name}
            <small>{units[l.unit]}</small>
          </span>
          <strong>{display(l)}</strong>
        </div>
      ))}
    </div>
  );
}
function Watch({ until }: { until: number }) {
  const [now, set] = useState(Date.now());
  useEffect(() => {
    const tick = () => set(Date.now());
    tick();
    const id = setInterval(() => {
      tick();
      if (Date.now() >= until) clearInterval(id);
    }, 500);
    document.addEventListener("visibilitychange", tick);
    return () => {
      clearInterval(id);
      document.removeEventListener("visibilitychange", tick);
    };
  }, [until]);
  return <strong>{until > now ? timer(until, now) : "Koniec przerwy"}</strong>;
}
function ExerciseFields({
  item,
  set,
}: {
  item: Exercise;
  set: (v: Exercise) => void;
}) {
  return (
    <div className="exerciseFields">
      <input
        aria-label="Nazwa ćwiczenia"
        placeholder="Nazwa ćwiczenia"
        maxLength={80}
        value={item.name}
        onChange={(e) => set({ ...item, name: e.target.value })}
      />
      <select
        aria-label="Sposób zapisu"
        value={item.unit}
        onChange={(e) => set({ ...item, unit: +e.target.value })}
      >
        {units.map((u, i) => (
          <option key={i} value={i}>
            {u}
          </option>
        ))}
      </select>
    </div>
  );
}
const empty = { name: "", unit: 0 };
export function Training({
  s,
  now,
  commit,
}: {
  s: Save;
  now: string;
  commit: (next: Save) => Promise<boolean>;
}) {
  const j = s.journal!,
    d = j.draft;
  const [editing, setEditing] = useState<{ index: number; p: Plan }>();
  const [exercise, choose] = useState(0),
    [custom, change] = useState(empty);
  const [kg, weight] = useState(""),
    [rep, reps] = useState(""),
    [rating, rate] = useState(""),
    [scale, effort] = useState<"RPE" | "RIR">("RIR"),
    [warm, warming] = useState(false);
  const [finish, end] = useState<{
    day: string;
    at: string;
    minutes: number;
  }>();
  const [idx, modify] = useState(-1);
  const [batch, preview] = useState<Entry[]>([]);
  const [error, warn] = useState("");
  const update = (patch: Partial<Journal>) =>
    commit({ ...s, journal: { ...j, ...patch } });
  const sorted = s.entries
    .filter((x) => x.workout)
    .sort((a, b) => (b.day + (b.at || "")).localeCompare(a.day + (a.at || "")));
  const all = sorted.flatMap((x) => x.workout!.sets);
  const records = new Map<string, Lift>();
  for (const l of all) {
    if (l.warm) continue;
    const id = key(l),
      r = records.get(id);
    if (!r || l.kg > r.kg || (l.kg === r.kg && l.reps > r.reps))
      records.set(id, l);
  }
  const clear = () => {
    modify(-1);
    weight("");
    reps("");
    rate("");
    warming(false);
  };
  const top = () => window.scrollTo(0, 0);
  const copy = (l: Lift) => {
    weight(String(l.kg));
    reps(String(l.reps));
    rate(l.rating === null ? "" : String(l.rating));
    effort(l.scale);
    warming(l.warm);
  };
  if (editing) {
    const { index, p } = editing;
    const set = (exercises: Exercise[]) =>
      setEditing({ index, p: { ...p, exercises } });
    return (
      <div className="training">
        <h2>{index < 0 ? "Własny plan" : "Edycja planu"}</h2>
        <label>
          Nazwa planu
          <input
            maxLength={80}
            value={p.name}
            onChange={(e) =>
              setEditing({ index, p: { ...p, name: e.target.value } })
            }
          />
        </label>
        {p.exercises.map((x, i) => (
          <div className="line" key={i}>
            <ExerciseFields
              item={x}
              set={(v) => set(p.exercises.map((y, n) => (i === n ? v : y)))}
            />
            <button
              aria-label={"Usuń ćwiczenie " + (i + 1)}
              onClick={() => set(p.exercises.filter((_, n) => n !== i))}
            >
              <Trash2 size={17} />
            </button>
          </div>
        ))}
        <button className="link" onClick={() => set([...p.exercises, empty])}>
          <Plus size={18} />
          Dodaj ćwiczenie
        </button>
        <button
          className="gold"
          onClick={async () => {
            if (
              await update({
                plans:
                  index < 0
                    ? [...j.plans, p]
                    : j.plans.map((a, i) => (i === index ? p : a)),
              })
            )
              setEditing(undefined);
          }}
        >
          Zapisz plan
        </button>
        <div className="line">
          <button onClick={() => setEditing(undefined)}>Anuluj</button>
          {index >= 0 && (
            <button
              onClick={async () => {
                if (
                  confirm("Usunąć plan? Historia pozostanie w dzienniku.") &&
                  (await update({
                    plans: j.plans.filter((_, i) => i !== index),
                  }))
                )
                  setEditing(undefined);
              }}
            >
              Usuń plan
            </button>
          )}
        </div>
      </div>
    );
  }
  if (d) {
    const x = d.exercises[exercise] || d.exercises[0];
    const previous = sorted.find((e) =>
      e.workout!.sets.some((y) => key(y) === key(x)),
    );
    const prior =
      previous?.workout?.sets.filter((y) => key(y) === key(x)) || [];
    const last = d.sets.filter((y) => key(y) === key(x)).at(-1);
    const lift: Lift = {
      ...x,
      kg: x.unit === 2 ? 0 : Number(kg.replace(",", ".")),
      reps: Number(rep),
      warm,
      scale,
      rating: rating === "" ? null : Number(rating.replace(",", ".")),
    };
    const pr = best(all, lift);
    return (
      <div className="training">
        <div className="line">
          <h2>{d.name}</h2>
          <small>
            {d.day} · {d.at}
          </small>
        </div>
        {d.until > 0 && (
          <div className="watch">
            <Clock3 size={18} />
            <Watch until={d.until} />
            <button onClick={() => update({ draft: { ...d, until: 0 } })}>
              Zamknij
            </button>
          </div>
        )}
        {!finish ? (
          <>
            <label>
              Ćwiczenie
              <select
                disabled={idx >= 0}
                value={exercise}
                onChange={(e) => {
                  choose(+e.target.value);
                  clear();
                }}
              >
                {d.exercises.map((y, i) => (
                  <option key={i} value={i}>
                    {y.name} ({d.sets.filter((l) => key(l) === key(y)).length})
                  </option>
                ))}
              </select>
            </label>
            <div className="prior">
              <small>
                {previous
                  ? "Poprzednio · " + previous.day
                  : "Pierwszy trening tego ćwiczenia"}
              </small>
              {prior.map((l, i) => (
                <button className="chip" key={i} onClick={() => copy(l)}>
                  {display(l)}
                </button>
              ))}
              {last && (
                <button className="chip" onClick={() => copy(last)}>
                  Kopiuj ostatnią serię
                </button>
              )}
            </div>
            <form
              onSubmit={async (e) => {
                e.preventDefault();
                const sets = [...d.sets];
                if (idx < 0) sets.push(lift);
                else sets[idx] = lift;
                if (
                  await update({
                    draft: {
                      ...d,
                      sets,
                      until:
                        idx < 0
                          ? j.rest
                            ? Date.now() + j.rest * 1000
                            : 0
                          : d.until,
                    },
                  })
                ) {
                  modify(-1);
                  rate("");
                  warming(false);
                }
              }}
            >
              <div className="pair">
                {x.unit !== 2 && (
                  <label>
                    {units[x.unit]}
                    <input
                      required
                      type="number"
                      step="0.001"
                      min="0"
                      max="5000"
                      inputMode="decimal"
                      value={kg}
                      onChange={(e) => weight(e.target.value)}
                    />
                  </label>
                )}
                <label>
                  Powtórzenia
                  <input
                    required
                    inputMode="numeric"
                    type="number"
                    min="1"
                    max="9999"
                    value={rep}
                    onChange={(e) => reps(e.target.value)}
                  />
                </label>
              </div>
              <div className="pair">
                <label>
                  Wskaźnik
                  <select
                    value={scale}
                    onChange={(e) => {
                      effort(e.target.value as "RIR" | "RPE");
                      rate("");
                    }}
                  >
                    <option>RIR</option>
                    <option>RPE</option>
                  </select>
                </label>
                <label>
                  {scale} · opcjonalnie
                  <input
                    type="number"
                    inputMode="decimal"
                    step="0.5"
                    min={scale === "RIR" ? 0 : 1}
                    max="10"
                    value={rating}
                    onChange={(e) => rate(e.target.value)}
                  />
                </label>
              </div>
              <label className="toggle">
                <input
                  type="checkbox"
                  checked={warm}
                  onChange={(e) => warming(e.target.checked)}
                />
                Seria rozgrzewkowa
              </label>
              {!warm && pr.kg >= 0 && (
                <small>
                  Rekord dla {rep} powt. · {pr.kg} {units[x.unit]}
                </small>
              )}
              {!warm && pr.reps > 0 && (
                <small>Rekord dla tego obciążenia · {pr.reps} powt.</small>
              )}
              <button className="gold">
                <Check size={18} />
                {idx >= 0 ? "Zapisz zmiany" : "Zapisz serię"}
              </button>
            </form>
            {idx >= 0 && <button onClick={clear}>Anuluj zmianę</button>}
            <label>
              Przerwa po serii
              <select
                value={j.rest}
                onChange={(e) => update({ rest: +e.target.value })}
              >
                {[0, 30, 45, 60, 90, 120, 150, 180, 240, 300].map((v) => (
                  <option key={v} value={v}>
                    {v ? v + " s" : "Wyłączona"}
                  </option>
                ))}
              </select>
            </label>
            {d.sets.map(
              (l, i) =>
                key(l) === key(x) && (
                  <div className="line" key={i}>
                    <button
                      disabled={idx >= 0}
                      onClick={() => {
                        copy(l);
                        modify(i);
                        top();
                      }}
                    >
                      <PenLine size={16} />
                      {display(l)}
                    </button>
                    <button
                      disabled={idx >= 0}
                      aria-label="Usuń serię"
                      onClick={() =>
                        confirm("Usunąć serię?") &&
                        update({
                          draft: {
                            ...d,
                            sets: d.sets.filter((_, k) => k !== i),
                          },
                        })
                      }
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                ),
            )}
            <details>
              <summary>Własne ćwiczenie w tej sesji</summary>
              <ExerciseFields item={custom} set={change} />
              <button
                disabled={idx >= 0}
                onClick={async () => {
                  if (
                    await update({
                      draft: { ...d, exercises: [...d.exercises, custom] },
                    })
                  ) {
                    change(empty);
                    choose(d.exercises.length);
                    clear();
                    top();
                  }
                }}
              >
                Dodaj do sesji
              </button>
            </details>
            <button
              className="outline"
              disabled={!d.sets.length || idx >= 0}
              onClick={() => {
                end({
                  day: d.day,
                  at: d.at,
                  minutes: Math.max(
                    1,
                    Math.round((Date.now() - d.started) / 60000),
                  ),
                });
                top();
              }}
            >
              Podsumuj trening ({d.sets.length})
            </button>
            <button
              className="delete"
              onClick={async () => {
                if (
                  confirm("Porzucić szkic bez XP?") &&
                  (await update({ draft: undefined }))
                ) {
                  clear();
                  choose(0);
                }
              }}
            >
              Porzuć szkic
            </button>
          </>
        ) : (
          <>
            <p>
              Potwierdź faktyczny czas treningu. Pomiń długie przerwy poza
              siłownią.
            </p>
            <label>
              Dzień
              <input
                type="date"
                min={shift(s.start, -14)}
                max={now}
                value={finish.day}
                onChange={(e) => end({ ...finish, day: e.target.value })}
              />
            </label>
            <div className="pair">
              <label>
                Początek
                <input
                  type="time"
                  value={finish.at}
                  onChange={(e) => end({ ...finish, at: e.target.value })}
                />
              </label>
              <label>
                Minuty
                <input
                  type="number"
                  inputMode="numeric"
                  min={1}
                  value={finish.minutes || ""}
                  onChange={(e) => end({ ...finish, minutes: +e.target.value })}
                />
              </label>
            </div>
            <button
              className="gold"
              onClick={async () => {
                if (
                  !finish.day ||
                  !finish.at ||
                  !Number.isInteger(finish.minutes) ||
                  finish.minutes < 1 ||
                  finish.minutes > 1440
                )
                  return alert("Sprawdź dzień, godzinę i liczbę minut.");
                const parts = splitEntry({
                  ...finish,
                  sport: 0,
                  workout: { name: d.name, sets: d.sets },
                });
                if (
                  parts.length > 1 &&
                  !confirm(
                    "Zapisać dwie części treningu po obu stronach północy? Serie będą w pierwszym wpisie.",
                  )
                )
                  return;
                if (
                  s.entries.some(
                    (e) =>
                      !e.at &&
                      parts.some((a) => a.day === e.day && e.sport !== 0),
                  ) &&
                  !confirm(
                    "Istnieje wpis bez godziny. Czy podane minuty nie pokrywają się z nim?",
                  )
                )
                  return;
                if (
                  await commit({
                    ...s,
                    journal: { ...j, draft: undefined },
                    entries: [...s.entries, ...parts],
                  })
                ) {
                  end(undefined);
                  clear();
                  choose(0);
                  top();
                }
              }}
            >
              Zakończ i zapisz
            </button>
            <button className="link" onClick={() => end(undefined)}>
              Wróć do serii
            </button>
            <Summary sets={d.sets} />
          </>
        )}
      </div>
    );
  }
  return (
    <div className="training">
      <div className="line">
        <h2>Moje plany</h2>
        <button
          className="link"
          onClick={() => {
            setEditing({ index: -1, p: { name: "", exercises: [empty] } });
            top();
          }}
        >
          <Plus size={17} />
          Nowy plan
        </button>
      </div>
      {j.paused ? (
        <p>
          Przerwa w planie. Możesz nadal dodawać aktywności ręcznie. Forma
          zmienia się jak zwykle.
        </p>
      ) : (
        j.plans.map((p, i) => (
          <div className="planCard" key={p.name}>
            <button
              className="start"
              onClick={async () => {
                const started = Date.now(),
                  at = new Intl.DateTimeFormat("sv-SE", {
                    timeZone: s.zone,
                    hour: "2-digit",
                    minute: "2-digit",
                    hourCycle: "h23",
                  }).format(started);
                if (
                  await update({
                    draft: { ...p, day: now, started, at, sets: [], until: 0 },
                  })
                ) {
                  choose(0);
                  clear();
                  top();
                }
              }}
            >
              <Dumbbell />
              <span>
                {p.name}
                <small>Rozpocznij · {p.exercises.length} ćw.</small>
              </span>
            </button>
            <button
              aria-label={"Edytuj " + p.name}
              onClick={() => {
                setEditing({ index: i, p });
                top();
              }}
            >
              <PenLine size={18} />
            </button>
          </div>
        ))
      )}
      <button className="link" onClick={() => update({ paused: !j.paused })}>
        {j.paused ? "Wznów plan" : "Wstrzymaj plan"}
      </button>
      <details>
        <summary>
          <Trophy size={17} /> Rekordy osobiste
        </summary>
        <small>
          Największy ciężar i liczba powtórzeń przy tym ciężarze. Bez
          rozgrzewek.
        </small>
        {records.size ? (
          <Summary sets={[...records.values()]} />
        ) : (
          <p>Zapisz pierwszą serię roboczą i zakończ trening.</p>
        )}
      </details>
      <details>
        <summary>Import aktywności · CSV / JSON</summary>
        <small>
          Wiersze CSV z nagłówkiem day,sport,minutes,at lub tablica JSON. Sport
          0 siłowy, 1 bieg, 2 spacer, 3 rower, 4 pływanie, 5 mobilność, 6 inny.
          Podaj czas HH:mm w strefie {s.zone}. Wiersz przykładowy
        </small>
        <code>{now},2,30,08:00</code>
        <input
          aria-label="Plik aktywności"
          type="file"
          accept=".json,.csv"
          onChange={async (e) => {
            const file = e.target.files?.[0];
            e.target.value = "";
            preview([]);
            warn("");
            if (!file) return;
            try {
              if (file.size > 5000000) throw Error("Maksymalnie 5 MB.");
              const entries = readActivities(await file.text(), s);
              preview(entries);
              if (!entries.length) warn("Brak nowych wpisów.");
            } catch (err) {
              warn(err instanceof Error ? err.message : "Nieprawidłowy plik");
            }
          }}
        />
        {error && <p role="alert">{error}</p>}
        {batch.length > 0 && (
          <>
            <p>
              Nowe wpisy: {batch.length} · +
              {progress({ ...s, entries: [...s.entries, ...batch] }).xp -
                progress(s).xp}{" "}
              XP
            </p>
            <div className="batch">
              {batch.slice(0, 20).map((e) => (
                <small key={e.day + e.at}>
                  {e.day} · {e.at} · {e.minutes} min
                </small>
              ))}
              {batch.length > 20 && <small>Pokazano pierwsze 20 wpisów.</small>}
            </div>
            <button
              className="gold"
              onClick={async () => {
                const untimed = new Set(
                  s.entries.filter((e) => !e.at).map((e) => e.day),
                );
                if (
                  batch.some((e) => untimed.has(e.day)) &&
                  !confirm(
                    "W tych dniach są wpisy bez godziny. Potwierdź, że to różne aktywności.",
                  )
                )
                  return;
                if (await commit({ ...s, entries: [...s.entries, ...batch] }))
                  preview([]);
              }}
            >
              Zatwierdź import
            </button>
            <button onClick={() => preview([])}>Anuluj</button>
          </>
        )}
      </details>
    </div>
  );
}
