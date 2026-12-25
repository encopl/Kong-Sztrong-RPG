import Dexie from "dexie";
import { fresh, validate, type Save } from "./game";
const db = new Dexie("KongSztrongRPG");
db.version(1).stores({ profiles: "" });
const profiles = db.table<Save, string>("profiles");
export const load = () =>
  db.transaction("rw", profiles, async () => {
    const v = await profiles.get("hero");
    if (v) return validate(v);
    const initial = fresh();
    await profiles.add(initial, "hero");
    return initial;
  });
export async function save(s: Save, expected: number) {
  const next = validate({ ...s, rev: expected + 1 });
  return db.transaction("rw", profiles, async () => {
    const current = await profiles.get("hero");
    if (current?.rev !== expected)
      throw Error("Zapis zmienił się w innym oknie. Odśwież aplikację.");
    await profiles.put(next, "hero");
    return next;
  });
}
const bytes = (text: string) => new TextEncoder().encode(text);
const encode = (arr: Uint8Array) =>
  btoa(Array.from(arr, (b) => String.fromCharCode(b)).join(""));
const decode = (str: string) =>
  Uint8Array.from(atob(str), (c) => c.charCodeAt(0));
async function key(pass: string, salt: Uint8Array<ArrayBuffer>) {
  const raw = await crypto.subtle.importKey(
    "raw",
    bytes(pass),
    "PBKDF2",
    false,
    ["deriveKey"],
  );
  return crypto.subtle.deriveKey(
    { name: "PBKDF2", salt, iterations: 600000, hash: "SHA-256" },
    raw,
    { name: "AES-GCM", length: 256 },
    false,
    ["encrypt", "decrypt"],
  );
}
export async function backup(data: Save, pass: string) {
  const salt = crypto.getRandomValues(new Uint8Array(16)),
    iv = crypto.getRandomValues(new Uint8Array(12));
  const body = await crypto.subtle.encrypt(
    { name: "AES-GCM", iv },
    await key(pass, salt),
    bytes(JSON.stringify(data)),
  );
  return JSON.stringify({
    format: "Kong-1",
    salt: encode(salt),
    iv: encode(iv),
    body: encode(new Uint8Array(body)),
  });
}
export async function restore(file: File, pass: string) {
  if (file.size > 5000000) throw Error();
  const a = JSON.parse(await file.text());
  if (a.format !== "Kong-1") throw Error();
  const raw = await crypto.subtle.decrypt(
    { name: "AES-GCM", iv: decode(a.iv) },
    await key(pass, decode(a.salt)),
    decode(a.body),
  );
  return validate(JSON.parse(new TextDecoder().decode(raw)));
}
