"use client";
import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";

function LoginForm() {
  const searchParams = useSearchParams();
  const [reg, setReg] = useState(false);
  useEffect(() => { setReg(searchParams.get("register") === "1"); }, [searchParams]);
  const [f, setF] = useState({}), [err, setErr] = useState("");
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  const go = async (e) => { e.preventDefault(); const r = await fetch(`/api/auth/${reg ? "register" : "login"}`, { method: "POST", body: JSON.stringify(f) });
    if (r.ok) location.href = "/"; else setErr((await r.json()).error); };
  return (<motion.form onSubmit={go} className="card" style={{ maxWidth: 380, margin: "40px auto" }} initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}>
    <h2>{reg ? "Register" : "Login"}</h2>
    <AnimatePresence>{reg && <motion.input key="n" initial={{ height: 0, opacity: 0 }} animate={{ height: 42, opacity: 1 }} exit={{ height: 0, opacity: 0 }} placeholder="Full name" onChange={set("name")} />}</AnimatePresence>
    <input placeholder="Email" type="email" onChange={set("email")} /><input placeholder="Password" type="password" onChange={set("password")} />
    {err && <p className="err">{err}</p>}
    <div className="row auth-actions"><button>{reg ? "Create Account" : "Sign In"}</button><button type="button" className="ghost" onClick={() => setReg(!reg)}>{reg ? "Already have an account?" : "Create an account"}</button></div>
  </motion.form>);
}

export default function Login() {
  return (
    <Suspense fallback={<p className="mut">Loading account form...</p>}>
      <LoginForm />
    </Suspense>
  );
}
