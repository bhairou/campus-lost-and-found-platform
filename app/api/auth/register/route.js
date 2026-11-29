import { NextResponse } from "next/server"; import bcrypt from "bcryptjs";
import db from "@/lib/db"; import { User } from "@/lib/models"; import { sign } from "@/lib/auth";
export async function POST(req) {
  const { name, email, password } = await req.json();
  if (!name || !email || (password || "").length < 6) return NextResponse.json({ error: "Name, email aur 6+ char password do" }, { status: 400 });
  await db();
  if (await User.findOne({ email: email.toLowerCase() })) return NextResponse.json({ error: "Email already registered" }, { status: 409 });
  const staff = (process.env.STAFF_EMAILS || "").split(",").includes(email.toLowerCase());
  const u = await User.create({ name, email: email.toLowerCase(), password: await bcrypt.hash(password, 10), role: staff ? "staff" : "student" });
  const res = NextResponse.json({ ok: true });
  res.cookies.set("token", await sign(u), { httpOnly: true, sameSite: "lax", path: "/", maxAge: 604800 });
  return res;
}
