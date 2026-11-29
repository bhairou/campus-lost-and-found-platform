import { NextResponse } from "next/server";
import db from "@/lib/db";
import { Feedback, Item } from "@/lib/models";

export async function GET() {
  await db();
  const [stories, feedback, items] = await Promise.all([
    Item.find({ status: "handed_over" }).select("title category location photo status custody createdAt").sort({ updatedAt: -1 }).limit(12),
    Feedback.find({}).populate("item", "title category location photo").sort({ createdAt: -1 }).limit(30),
    Item.find({}).select("title category location status photo").sort({ updatedAt: -1 }).limit(30)
  ]);

  return NextResponse.json({ stories, feedback, items });
}

export async function POST(request) {
  await db();
  const body = await request.json();
  const itemId = String(body.itemId || "");
  const rating = Number(body.rating);
  const comment = String(body.comment || "").trim();
  const name = String(body.name || "Anonymous").trim().slice(0, 80);

  if (!itemId) return NextResponse.json({ error: "Please select an item." }, { status: 400 });
  if (!Number.isInteger(rating) || rating < 1 || rating > 5) return NextResponse.json({ error: "Choose a rating from 1 to 5." }, { status: 400 });
  if (!comment) return NextResponse.json({ error: "Write a comment before submitting." }, { status: 400 });

  const item = await Item.findById(itemId);
  if (!item) return NextResponse.json({ error: "Item not found." }, { status: 404 });
  if (item.status !== "handed_over") return NextResponse.json({ error: "Feedback is available after verified handover." }, { status: 400 });

  const saved = await Feedback.create({ item: item._id, name: name || "Anonymous", rating, comment });
  return NextResponse.json({ ok: true, feedback: saved }, { status: 201 });
}
