import { NextResponse } from "next/server"; import db from "@/lib/db"; import { Item } from "@/lib/models"; import { verifyChain } from "@/lib/chain";
const toks = (s = "") => new Set(s.toLowerCase().split(/\W+/).filter((w) => w.length > 2));
export async function GET(_, { params }) {
  const { id } = await params; await db();
  const item = await Item.findById(id).select("-secretHash -claims -reporter"); if (!item) return NextResponse.json({ error: "Not found" }, { status: 404 });
  // simple matching: opposite kind, token overlap (secret detail kabhi expose nahi hota)
  const a = toks(`${item.title} ${item.category} ${item.location} ${item.description}`);
  const others = await Item.find({ kind: item.kind === "lost" ? "found" : "lost", status: "open" }).select("title category location photo kind").limit(100);
  const matches = others.map((o) => ({ o, s: [...toks(`${o.title} ${o.category} ${o.location}`)].filter((w) => a.has(w)).length }))
    .filter((x) => x.s > 0).sort((x, y) => y.s - x.s).slice(0, 3).map((x) => x.o);
  return NextResponse.json({ item, matches, chainValid: verifyChain(item.custody) });
}
