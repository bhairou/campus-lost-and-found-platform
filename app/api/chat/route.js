import { NextResponse } from "next/server";
import db from "@/lib/db";
import { Item } from "@/lib/models";

export async function POST(request) {
  try {
    const { message = "" } = await request.json();
    const text = String(message).trim().toLowerCase();

    if (!text) {
      return NextResponse.json({ reply: "Ask me how to report, search, claim, or hand over an item." });
    }

    if (/lost|lose|missing|misplaced/.test(text)) {
      return NextResponse.json({ reply: "To report a lost item, open Report Lost, add the item title, category, location, and photo, then submit. Do not include private identifying details in the public description." });
    }

    if (/found|found item/.test(text)) {
      return NextResponse.json({ reply: "To report a found item, open Report Found and set a hidden verification question. The real owner should be able to answer it correctly." });
    }

    if (/claim|owner|ownership/.test(text)) {
      return NextResponse.json({ reply: "Open the found item's page and answer the hidden verification question. After verification, collect the item from the security desk." });
    }

    if (/handover|handover|staff|security/.test(text)) {
      return NextResponse.json({ reply: "Only staff accounts can record handovers. From the item page, staff can mark it as received by security and then handed over." });
    }

    if (/categor|electronics|pets|documents|jewelry|wallet|bags|keys|clothing/.test(text)) {
      await db();
      const categoryMatch = ["Electronics", "Pets", "Documents", "Jewelry", "Bags & Wallets", "Keys", "Clothing", "Other"]
        .find((category) => text.includes(category.toLowerCase()));
      const filter = categoryMatch ? { category: categoryMatch } : {};
      const items = await Item.find(filter).sort({ createdAt: -1 }).limit(5).select("title location kind status category");
      if (!items.length) {
        return NextResponse.json({ reply: categoryMatch ? `There are no ${categoryMatch} items reported yet.` : "Choose a category card on the home page to browse available items." });
      }
      const names = items.map((item) => `${item.title}${item.location ? ` at ${item.location}` : ""}`).join(", ");
      return NextResponse.json({ reply: `Here are some recent matches: ${names}.` });
    }

    await db();
    const searchTerm = text.replace(/\b(show|find|search|item|items|for|me|please|recent|any|is|there)\b/g, " ").trim();
    if (searchTerm.length >= 3) {
      const escaped = searchTerm.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      const items = await Item.find({
        $or: ["title", "description", "location", "category"].map((field) => ({ [field]: new RegExp(escaped, "i") }))
      }).sort({ createdAt: -1 }).limit(5).select("title location kind status");
      if (items.length) {
        const names = items.map((item) => `${item.title}${item.location ? ` at ${item.location}` : ""}`).join(", ");
        return NextResponse.json({ reply: `I found these items: ${names}. Open the home page to search or filter them.` });
      }
    }

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return NextResponse.json({ reply: "The Gemini API key is not configured yet." }, { status: 500 });
    }

    const body = JSON.stringify({
      systemInstruction: {
        parts: [{ text: "You are the Khojx Campus Lost and Found assistant. Answer briefly, accurately, and in English. Help users report lost or found items, search categories, claim found items, and understand staff handovers. Never ask for or expose passwords or private verification answers." }]
      },
      contents: [{ role: "user", parts: [{ text: String(message).trim() }] }]
    });

    let geminiData = null;
    let geminiError = "";
    for (const model of ["gemini-3.8-flash", "gemini-2.0-flash"]) {
      const geminiResponse = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(apiKey)}`,
        { method: "POST", headers: { "Content-Type": "application/json" }, body }
      );

      if (geminiResponse.ok) {
        geminiData = await geminiResponse.json();
        break;
      }

      geminiError = await geminiResponse.text();
      console.error(`Gemini API error (${model}):`, geminiError);
    }

    if (!geminiData) {
      return NextResponse.json({ reply: "I could not contact the AI assistant right now. Please try again." }, { status: 502 });
    }

    const reply = geminiData.candidates?.[0]?.content?.parts?.map((part) => part.text || "").join(" ").trim();
    return NextResponse.json({ reply: reply || "I could not generate an answer. Please try again." });
  } catch (error) {
    return NextResponse.json({ reply: "I could not process that request right now. Please try again." }, { status: 500 });
  }
}
