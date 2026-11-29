import { NextResponse } from "next/server"; import db from "@/lib/db"; import { Item } from "@/lib/models";
import { getUser } from "@/lib/auth"; import { sha, norm, addEvent } from "@/lib/chain";
const PUBLIC = "-secretHash -claims -reporter";
export async function GET(req) {
  await db(); const q = new URL(req.url).searchParams, f = {};
  if (q.get("kind")) f.kind = q.get("kind");
  if (q.get("q")) f.$or = ["title", "description", "location", "category"].map((k) => ({ [k]: new RegExp(q.get("q").replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "i") }));
  return NextResponse.json(await Item.find(f).select(PUBLIC + " -custody").sort({ createdAt: -1 }).limit(60));
}
export async function POST(req) {
  const u = await getUser(); if (!u) return NextResponse.json({ error: "Please sign in first." }, { status: 401 });
  const b = await req.json();
  const title = String(b.title || "").trim();
  const description = String(b.description || "").trim();
  const category = String(b.category || "").trim();
  const location = String(b.location || "").trim();
  if (!title || !b.kind) return NextResponse.json({ error: "A title and item type are required." }, { status: 400 });
  if (!category) return NextResponse.json({ error: "Please select a category." }, { status: 400 });
  if (!location) return NextResponse.json({ error: "Please enter or detect the location." }, { status: 400 });
  if (!description) return NextResponse.json({ error: "Please add a public description." }, { status: 400 });
  if (b.kind === "found" && (!String(b.secretQ || "").trim() || !String(b.secret || "").trim())) return NextResponse.json({ error: "A found item needs a verification question and answer." }, { status: 400 });
  if (b.photo && b.photo.length > 600000) return NextResponse.json({ error: "The photo is too large." }, { status: 413 });
  await db();
  const item = new Item({ kind: b.kind, title, description, category, location, photo: b.photo,
    reporter: u.id, secretQ: b.kind === "found" ? String(b.secretQ).trim() : undefined, secretHash: b.kind === "found" ? sha(norm(b.secret)) : undefined });
  addEvent(item, b.kind === "found" ? "reported_found" : "reported_lost", u.name);
  await item.save(); return NextResponse.json({ id: item._id });
}
