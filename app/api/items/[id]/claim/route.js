import { NextResponse } from "next/server"; import db from "@/lib/db"; import { Item } from "@/lib/models";
import { getUser } from "@/lib/auth"; import { sha, norm, addEvent } from "@/lib/chain";
export async function POST(req, { params }) {
  const u = await getUser(); if (!u) return NextResponse.json({ error: "Login karo" }, { status: 401 });
  const { id } = await params; const { answer } = await req.json(); await db();
  const item = await Item.findById(id); if (!item || item.kind !== "found" || item.status !== "open") return NextResponse.json({ error: "Claim possible nahi" }, { status: 400 });
  if (item.claims.filter((c) => c.user === u.id && !c.ok).length >= 3) return NextResponse.json({ error: "Max 3 attempts ho gaye" }, { status: 429 });
  const ok = !!item.secretHash && sha(norm(answer)) === item.secretHash;
  item.claims.push({ user: u.id, ok, at: new Date() });
  if (ok) { item.status = "claimed"; addEvent(item, "ownership_verified", u.name, "Hidden detail match hua"); }
  await item.save(); return NextResponse.json({ ok });
}
