import { NextResponse } from "next/server"; import db from "@/lib/db"; import { Item } from "@/lib/models"; import { getUser } from "@/lib/auth"; import { addEvent } from "@/lib/chain";
export async function POST(req, { params }) {
  const u = await getUser(); if (!u || u.role !== "staff") return NextResponse.json({ error: "Sirf staff" }, { status: 403 });
  const { id } = await params; const { action, note } = await req.json(); await db();
  if (!["received_by_security", "handed_over"].includes(action)) return NextResponse.json({ error: "Bad action" }, { status: 400 });
  const item = await Item.findById(id); if (!item) return NextResponse.json({ error: "Not found" }, { status: 404 });
  if (action === "handed_over") { if (item.status !== "claimed") return NextResponse.json({ error: "Pehle ownership verify hona chahiye" }, { status: 400 }); item.status = "handed_over"; }
  addEvent(item, action, u.name, note || ""); await item.save(); return NextResponse.json({ ok: true });
}
