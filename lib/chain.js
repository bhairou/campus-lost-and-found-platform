import { createHash } from "crypto";
export const sha = (s) => createHash("sha256").update(s).digest("hex");
export const norm = (s = "") => s.trim().toLowerCase().replace(/\s+/g, " ");
// Har custody event pichhle event ke hash se linked hai -> tamper-evident chain
export function addEvent(item, action, by, note = "") {
  const prev = item.custody.at(-1)?.hash || "GENESIS", at = new Date();
  item.custody.push({ action, by, note, at, prev, hash: sha(prev + action + by + note + at.toISOString()) });
}
export function verifyChain(custody) {
  let prev = "GENESIS";
  return custody.every((e) => { const ok = e.prev === prev && e.hash === sha(prev + e.action + e.by + e.note + new Date(e.at).toISOString()); prev = e.hash; return ok; });
}
