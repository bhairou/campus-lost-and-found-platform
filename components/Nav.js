"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function Nav() {
  const [u, setU] = useState(null);
  useEffect(() => { fetch("/api/auth/me").then((r) => r.json()).then((d) => setU(d.user)); }, []);
  const out = async () => { await fetch("/api/auth/logout", { method: "POST" }); location.href = "/"; };

  return (<motion.nav initial={{ y: -40, opacity: 0 }} animate={{ y: 0, opacity: 1 }}>
    <b><Link href="/" className="brand"><span>♡</span> Khojx</Link></b>
    <div className="nav-links">
      <Link href="/">Home</Link>
      <Link href="/report?kind=lost">Report Lost</Link>
      <Link href="/report?kind=found">Report Found</Link>
      <Link href="/success-stories">Success Stories</Link>
    </div>
    {u ? (<div className="nav-actions"><span className="nav-user">{u.name}{u.role === "staff" ? " (Staff)" : ""}</span><button className="ghost" onClick={out}>Sign Out</button></div>) : (
      <div className="nav-actions"><Link className="nav-login" href="/login">Sign In</Link><Link className="nav-signup" href="/login?register=1">Sign Up</Link></div>
    )}
  </motion.nav>);
}
