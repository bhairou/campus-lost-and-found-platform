import { NextResponse } from "next/server"; import bcrypt from "bcryptjs";
import db from "@/lib/db"; import { User } from "@/lib/models"; import { sign } from "@/lib/auth";
export async function POST(req) {
  const { email, password } = await req.json(); await db();
  const u = await User.findOne({ email: (email || "").toLowerCase() });
  if (!u || !(await bcrypt.compare(password || "", u.password))) return NextResponse.json({ error: "Galat email ya password" }, { status: 401 });
  const res = NextResponse.json({ ok: true });
  res.cookies.set("token", await sign(u), { httpOnly: true, sameSite: "lax", path: "/", maxAge: 604800 });
  return res;
}
