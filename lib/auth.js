import { SignJWT, jwtVerify } from "jose";
import { cookies } from "next/headers";
const key = () => new TextEncoder().encode(process.env.JWT_SECRET);
export const sign = (u) => new SignJWT({ id: u._id.toString(), name: u.name, role: u.role })
  .setProtectedHeader({ alg: "HS256" }).setExpirationTime("7d").sign(key());
export async function getUser() {
  const t = (await cookies()).get("token")?.value; if (!t) return null;
  try { return (await jwtVerify(t, key())).payload; } catch { return null; }
}
