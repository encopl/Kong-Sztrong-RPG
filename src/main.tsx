import { Training, Summary } from "./Journal";
import { evolution, splitEntry } from "./game";
import { useEffect, useState, useRef } from "react";
import { createRoot } from "react-dom/client";
import {
  Crown,
  Settings,
  Dumbbell,
  Map,
  Backpack,
  BookOpen,
  Plus,
  ChevronRight,
  Flame,
  X,
  Shield,
  Heart,
  Wind,
  Zap,
  BicepsFlexed,
  Footprints,
  Lock,
  Check,
  Trash2,
  ArrowLeft,
  ScrollText,
  PenLine,
  Download,
} from "lucide-react";
import { type Save, type Entry, progress, sports, shift, today } from "./game";
import { load, save, backup, restore } from "./store";
import "@fontsource/cinzel/latin-700.css";
import "@fontsource/cinzel/latin-ext-700.css";
import "@fontsource/inter/latin-400.css";
import "@fontsource/inter/latin-ext-400.css";
import "./style.css";

const tabs = ["Kong", "Trening", "Świat", "Ekwipunek", "Kronika", "Ustawienia"];
const icons = [Crown, Dumbbell, Map, Backpack, BookOpen];
const attributes = [
  "Siła",
  "Witalność",
  "Wytrzymałość",
  "Zwinność",
  "Kondycja",
  "Obrona",
];
const symbols = [BicepsFlexed, Heart, Wind, Footprints, Zap, Shield];
const regions = [
  "Dżungla Źródeł",
  "Dzikie Wyżyny",
  "Zapomniane Ruiny",
  "Kanion Czaszek",
  "Lodowe Turnie",
  "Morze Popiołu",
  "Świątynia Tytanów",
  "Królestwo Tytanów",
];
const date = (d: string) => d.split("-").reverse().join(".");
const root = createRoot(document.querySelector("#root")!);
function Game({ initial }: { initial: Save }) {
  const [s, set] = useState(initial),
    [page, view] = useState(0),
    [ready, status] = useState(false);
  const [now, clock] = useState(today(s.zone)),
    [message, say] = useState(""),
    [pass, password] = useState("");
  const [entry, edit] = useState<Entry>(),
    [old, original] = useState<Entry>(),
    [modal, show] = useState("");
  const dialog = useRef<HTMLDialogElement>(null);
  const p = progress(s, now),
    m = p.history.at(-1)?.minutes || 0;
  const stage = evolution(p.level);
  const activities = s.entries
    .slice()
    .sort((a, b) => (b.day + (b.at || "")).localeCompare(a.day + (a.at || "")));
  useEffect(() => {
    if (
      location.protocol === "file:" ||
      document.documentElement.hasAttribute("data-preview") ||
      !("serviceWorker" in navigator) ||
      !import.meta.env.PROD
    )
      return;
    const sw = navigator.serviceWorker;
    sw.onmessage = (e) => status(e.data === "ready");
    const check = () => sw.controller?.postMessage("check");
    sw.oncontrollerchange = check;
    sw.register("./sw.js")
      .then(() => sw.ready)
      .then(check)
      .catch(() => status(false));
    document.addEventListener("visibilitychange", check);
    return () => document.removeEventListener("visibilitychange", check);
  }, []);
  useEffect(() => {
    const update = () => clock(today(s.zone));
    update();
    const t = setInterval(update, 30000);
    document.addEventListener("visibilitychange", update);
    return () => {
      clearInterval(t);
      document.removeEventListener("visibilitychange", update);
    };
  }, [s.zone]);
  useEffect(() => {
    if (modal) dialog.current?.showModal();
    else dialog.current?.close();
  }, [modal]);
  function go(i: number) {
    view(i);
    say("");
    password("");
    window.scrollTo(0, 0);
  }
  function add(e?: Entry) {
    edit(e || { sport: 0, day: now, minutes: 30 });
    original(e);
    show("entry");
    say("");
  }
  async function commit(next: Save) {
    try {
      const v = await save(next, s.rev);
      set(v);
      show("");
      say("Zapisano na urządzeniu");
      return true;
    } catch (e) {
      alert(e instanceof Error ? e.message : "Nie udało się zapisać");
      return false;
    }
  }
  function record(e?: Entry) {
    const entries = s.entries.filter((x) => x !== old);
    if (e) {
      if (
        splitEntry(e).some((item) =>
          entries.some(
            (x) =>
              x.day === item.day &&
              (!item.at || !x.at) &&
              x.sport !== item.sport,
          ),
        ) &&
        !confirm(
          "W tym dniu są już inne wpisy. Czy podane minuty nie pokrywają się z nimi?",
        )
      )
        return;
      const parts = splitEntry(e);
      if (
        parts.length > 1 &&
        !confirm(
          "Zapisać osobne wpisy po obu stronach północy? Późniejsze zmiany każdego wpisu będą niezależne.",
        )
      )
        return;
      entries.push(...parts);
    }
    void commit({ ...s, entries });
  }
  const action = (
    <button className="gold" onClick={() => add()}>
      <Plus /> Dodaj aktywność
    </button>
  );
  const info = (
    <button className="panel form" onClick={() => show("form")}>
      <span className="badge">
        <Flame />
      </span>
      <span className="grow">
        <span className="line">
          <strong>Forma Konga</strong>
          <b>
            {p.form}
            <small> / 100</small>
          </b>
        </span>
        <span className="meter">
          <i style={{ width: p.form + "%" }} />
        </span>
        <small>
          {m
            ? "Dzisiaj zapisano " + m + " min"
            : p.rest > 2
              ? "Przerwa · " + p.rest + " pełnych dni"
              : "Dzisiaj bez aktywności"}
        </small>
      </span>
      <ChevronRight size={19} />
    </button>
  );
  const rows = activities.map((e) => (
    <button
      key={e.day + e.sport + (e.at || "")}
      className="panel line"
      onClick={() => add(e)}
    >
      <span>
        {e.workout?.name || sports[e.sport]}
        <small>
          {date(e.day)} {e.at} · {e.minutes} min
        </small>
      </span>
      <PenLine size={17} />
    </button>
  ));
  return (
    <>
      <header>
        <div>
          <Crown />
          <span>
            Kong Sztrong <em>RPG</em>
          </span>
          <button
            aria-label="Ustawienia"
            onClick={() => go(page === 5 ? 0 : 5)}
          >
            {page === 5 ? <ArrowLeft /> : <Settings />}
          </button>
        </div>
      </header>
      <main className={page === 0 ? "home" : ""}>
        {page === 0 ? (
          <>
            <section
              className={"hero stage-" + stage.index}
              aria-label={stage.current.art}
            >
              <div className="identity">
                <div className="level">
                  <small>POZ.</small>
                  {p.level}
                </div>
                <div className="grow">
                  <h1>{stage.current.name}</h1>
                  <div className="line xp">
                    <span>Doświadczenie</span>
                    <strong>
                      {p.level === 120
                        ? "MAX"
                        : p.earned + " / " + p.goal + " XP"}
                    </strong>
                  </div>
                  <div className="meter">
                    <i style={{ width: (100 * p.earned) / p.goal + "%" }} />
                  </div>
                </div>
              </div>
            </section>
            <section className="content">
              {info}
              <div className="evolution">
                <span>Etap {stage.index + 1}/8</span>
                <span>
                  {stage.next ? (
                    <>
                      Poz. {stage.next.min} · {stage.next.name}
                    </>
                  ) : (
                    "Król tytanów"
                  )}
                </span>
              </div>
              <h2>Cechy bohatera</h2>
              <div className="stats">
                {attributes.map((a, i) => {
                  const Icon = symbols[i];
                  return (
                    <div key={a}>
                      <Icon size={20} />
                      <span>{a}</span>
                      <b title={"Z aktywności: +" + p.points[i]}>
                        {9 + p.level + p.points[i]}
                      </b>
                    </div>
                  );
                })}
              </div>
              {s.journal?.draft ? (
                <button className="gold" onClick={() => go(1)}>
                  Wznów trening
                </button>
              ) : (
                action
              )}
              <small className="notice" role="status">
                {message}
              </small>
            </section>
          </>
        ) : (
          <section className="content sub">
            <h1>{tabs[page]}</h1>
            {page === 1 && message && <small role="status">{message}</small>}
            {page === 1 && (
              <>
                {!s.journal?.draft && action}
                <Training s={s} now={now} commit={commit} />
                <h2>Historia treningów</h2>
                {rows.length ? (
                  rows
                ) : (
                  <p>
                    Twój pierwszy wpis pojawi się tutaj. Możesz też uzupełnić
                    wcześniejsze dni.
                  </p>
                )}
                {info}
              </>
            )}
            {page === 2 && (
              <>
                <div className="jungle">
                  <h2>Dżungla Źródeł</h2>
                </div>
                <p>
                  Pod korzeniami olbrzymiego drzewa bije kamienne serce wyspy.
                  Odszukaj osiem żeber rozproszonych po krainach.
                </p>
                <small>Atlas kampanii · walki w kolejnej fazie</small>
                {regions.map((r, i) => (
                  <div className="panel line" key={r}>
                    {r}
                    <small>{[1, 10, 20, 32, 45, 58, 72, 88][i]} poz.</small>
                    <Lock size={15} />
                  </div>
                ))}
              </>
            )}
            {page === 3 && (
              <>
                <p>
                  Podgląd miejsc na wyposażenie. Łupy i zakładanie sprzętu
                  pojawią się wraz z kampanią.
                </p>
                {[
                  "Hełm",
                  "Napierśnik",
                  "Naramienniki",
                  "Rękawice",
                  "Pas",
                  "Nagolenniki",
                  "Broń",
                  "Amulet",
                  "Pierścień",
                  "Relikt",
                ].map((a) => (
                  <div className="panel line" key={a}>
                    <Shield size={18} />
                    {a}
                    <small>Puste</small>
                  </div>
                ))}
              </>
            )}
            {page === 4 && (
              <>
                <div className="panel line">
                  <ScrollText />
                  {p.xp} XP · {p.minutes} min · Aktywne dni: {p.days}
                </div>
                {info}
                <h2>Ostatnie 14 dni</h2>
                {p.history
                  .slice(-14)
                  .reverse()
                  .map((d) => (
                    <div key={d.day} className="panel line">
                      {date(d.day)}
                      <small>{d.minutes} min</small>
                      <b>{d.form} pkt</b>
                    </div>
                  ))}
              </>
            )}
            {page === 5 && (
              <>
                <div className="line panel">
                  {ready ? <Check /> : <Wind />}
                  {ready
                    ? "Gotowe do gry offline"
                    : "Nie potwierdzono gotowości offline"}
                </div>
                <p>
                  W Safari wybierz „Udostępnij” i „Do ekranu początkowego”.
                  Otwórz ikonę z dostępem do sieci. Przed rejsem sprawdź start w
                  trybie samolotowym.
                </p>
                <h2>Kopia zapasowa</h2>
                <p>
                  Wpisy są tylko na tym urządzeniu. Zachowaj plik poza
                  aplikacją. Bez hasła nie odzyskasz kopii.
                </p>
                <label>
                  Hasło kopii
                  <input
                    type="password"
                    autoComplete="off"
                    placeholder="Minimum 8 znaków"
                    value={pass}
                    onChange={(e) => password(e.target.value)}
                  />
                </label>
                <button
                  className="gold"
                  disabled={pass.length < 8}
                  onClick={async () => {
                    try {
                      const a = document.createElement("a");
                      a.href = URL.createObjectURL(
                        new Blob([await backup(s, pass)], {
                          type: "application/json",
                        }),
                      );
                      a.download = "Kong-" + now + ".json";
                      a.click();
                      setTimeout(() => URL.revokeObjectURL(a.href), 60000);
                    } catch {
                      say("Nie udało się utworzyć kopii.");
                    }
                  }}
                >
                  <Download size={19} /> Pobierz kopię
                </button>
                <label>
                  Przywróć kopię
                  <input
                    type="file"
                    disabled={pass.length < 8}
                    accept=".json,application/json"
                    onChange={async (e) => {
                      const file = e.target.files?.[0];
                      e.target.value = "";
                      if (!file) return;
                      try {
                        const data = await restore(file, pass);
                        if (
                          confirm(
                            "Zastąpić bieżący zapis? Poziom " +
                              progress(data).level +
                              ", liczba wpisów: " +
                              data.entries.length,
                          )
                        )
                          await commit(data);
                      } catch {
                        say(
                          "Błędne hasło lub uszkodzony plik. Zapis pozostał bez zmian.",
                        );
                      }
                    }}
                  />
                </label>
                <p role="status">{message}</p>
                <small>Strefa rozliczeń · {s.zone}</small>
                <small>Wersja 0.3.0 · Polski · Dane ręczne</small>
              </>
            )}
          </section>
        )}
      </main>
      <nav>
        {icons.map((Icon, i) => (
          <button
            key={i}
            aria-current={page === i ? "page" : undefined}
            onClick={() => go(i)}
          >
            <Icon />
            {tabs[i]}
          </button>
        ))}
      </nav>
      <dialog ref={dialog} onCancel={() => show("")}>
        <button className="close" aria-label="Zamknij" onClick={() => show("")}>
          <X />
        </button>
        {modal === "form" ? (
          <>
            <h2>Forma Konga</h2>
            <p>
              Startujesz z 50 punktami. Każdy aktywny dzień daje +5, niezależnie
              od długości i liczby treningów. Maksimum to 100.
            </p>
            <p>
              Pierwsze dwa pełne dni bez aktywności są wolne od spadków. Od
              trzeciego tracisz 2 punkty za każdy zakończony dzień, do minimum
              0.
            </p>
            <p>
              Forma opisuje regularność w grze. Nie zmienia poziomu, XP ani
              ekwipunku. Uzupełnienie historii przeliczy wynik.
            </p>
          </>
        ) : (
          entry && (
            <form
              onSubmit={(ev) => {
                ev.preventDefault();
                record(entry);
              }}
            >
              <h2>{old ? "Edytuj aktywność" : "Nowa aktywność"}</h2>
              <label>
                Rodzaj
                <select
                  disabled={!!entry.workout}
                  value={entry.sport}
                  onChange={(e) => edit({ ...entry, sport: +e.target.value })}
                >
                  {sports.map((x, i) => (
                    <option value={i} key={i}>
                      {x}
                    </option>
                  ))}
                </select>
              </label>
              <label>
                Data
                <input
                  type="date"
                  required
                  min={shift(s.start, -14)}
                  max={now}
                  value={entry.day}
                  onChange={(e) => edit({ ...entry, day: e.target.value })}
                />
              </label>
              <label>
                Początek · opcjonalnie ({s.zone})
                <input
                  type="time"
                  value={entry.at || ""}
                  onChange={(e) =>
                    edit({ ...entry, at: e.target.value || undefined })
                  }
                />
              </label>
              <label>
                Łączny czas w minutach
                <input
                  type="number"
                  inputMode="numeric"
                  min="1"
                  max="1440"
                  required
                  value={entry.minutes || ""}
                  onChange={(e) => edit({ ...entry, minutes: +e.target.value })}
                />
              </label>
              <small>
                Bez godziny wpisz sumę dla tego sportu w dniu. Nie licz tych
                samych minut dwa razy.
              </small>
              {entry.workout && <Summary sets={entry.workout.sets} />}
              <button className="gold">Zapisz aktywność</button>
              {old && (
                <button
                  type="button"
                  className="delete"
                  onClick={() =>
                    confirm("Usunąć wpis i przeliczyć postęp?") && record()
                  }
                >
                  <Trash2 size={17} /> Usuń wpis
                </button>
              )}
            </form>
          )
        )}
      </dialog>
    </>
  );
}
load()
  .then((initial) => root.render(<Game initial={initial} />))
  .catch(() =>
    root.render(
      <p style={{ color: "white" }}>
        Nie można otworzyć lokalnego zapisu. Sprawdź pamięć urządzenia i odśwież
        stronę.
      </p>,
    ),
  );
