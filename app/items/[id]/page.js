"use client";
import Link from "next/link"; import { useEffect, useState, use } from "react"; import { motion } from "framer-motion";
export default function Item({ params }) {
  const { id } = use(params); const [d, setD] = useState(null), [u, setU] = useState(null), [ans, setAns] = useState(""), [msg, setMsg] = useState(""), [note, setNote] = useState("");
  const load = () => fetch(`/api/items/${id}`).then((r) => r.json()).then(setD);
  useEffect(() => { load(); fetch("/api/auth/me").then((r) => r.json()).then((x) => setU(x.user)); }, [id]);
  const post = async (path, body) => { const r = await fetch(`/api/items/${id}/${path}`, { method: "POST", body: JSON.stringify(body) }); const j = await r.json(); await load(); return { r, j }; };
  const claim = async () => { const { j } = await post("claim", { answer: ans }); setMsg(j.ok ? "Ownership verified. Collect the item from the security desk." : j.error || "The answer did not match."); };
  if (!d?.item) return <p className="mut">Loading item details...</p>; const it = d.item;
  return (<div className="detail-layout">
    <motion.div className="card detail-main" initial={{ opacity: 0, x: -40 }} animate={{ opacity: 1, x: 0 }}>
      {it.photo ? <img className="detail-photo" src={it.photo} alt={it.title} /> : <div className="detail-photo detail-photo-placeholder"><span>Item Photo</span></div>}
      <div className="detail-content">
      <div className="detail-badges"><span className={`tag ${it.kind}`}>{it.kind}</span><span className="tag status-tag">{it.status}</span></div>
      <h2>{it.title}</h2>
      <p className="detail-description">{it.description}</p><p className="detail-meta">Location: {it.location}<br />Category: {it.category}</p>
      {it.kind === "found" && it.status === "open" && u && (<><p>Verification: {it.secretQ || "Enter an identifying detail for this item."}</p>
        <input value={ans} onChange={(e) => setAns(e.target.value)} placeholder="Your answer" /><button onClick={claim}>Claim Item</button></>)}
      {msg && <motion.p initial={{ scale: 0.8 }} animate={{ scale: 1 }}>{msg}</motion.p>}
      {u?.role === "staff" && (<div className="handover-actions"><input placeholder="Note (optional)" onChange={(e) => setNote(e.target.value)} />
        <div className="row"><button className="ghost" onClick={() => post("handover", { action: "received_by_security", note })}>Received</button>
        <button onClick={() => post("handover", { action: "handed_over", note })}>Handover done</button></div></div>)}
      </div>
    </motion.div>
    <div>
      <motion.div className="card" initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }}>
        <h3>Custody Chain {d.chainValid ? "Verified" : "Tampered"}</h3>
        <div className="tl">{it.custody.map((e, i) => (<motion.div key={e.hash} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.15 * i }}>
          <b>{e.action.replaceAll("_", " ")}</b> — {e.by}<div className="mut">{new Date(e.at).toLocaleString()} • #{e.hash.slice(0, 8)}</div>{e.note && <div>{e.note}</div>}</motion.div>))}</div>
      </motion.div>
      {d.matches.length > 0 && (<motion.div className="card" style={{ marginTop: 16 }} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }}>
        <h3>Possible Matches</h3>{d.matches.map((m) => <p key={m._id}><Link href={`/items/${m._id}`}>→ {m.title} <span className="mut">({m.location})</span></Link></p>)}</motion.div>)}
    </div>
  </div>);
}
