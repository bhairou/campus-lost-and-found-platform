"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const categories = [
  { name: "Electronics", icon: "▯", tone: "blue", description: "Phones, chargers and devices" },
  { name: "Pets", icon: "♧", tone: "orange", description: "Lost and found pets" },
  { name: "Documents", icon: "▤", tone: "slate", description: "IDs, cards and papers" },
  { name: "Jewelry", icon: "◇", tone: "pink", description: "Rings, chains and watches" },
  { name: "Bags & Wallets", icon: "▣", tone: "violet", description: "Bags, wallets and belts" },
  { name: "Keys", icon: "⚿", tone: "green", description: "Car, house and room keys" },
  { name: "Clothing", icon: "♙", tone: "purple", description: "Jackets, hoodies and shoes" },
  { name: "Other", icon: "⬡", tone: "amber", description: "Other campus belongings" },
];

export default function Home() {
  const [items, setItems] = useState([]);
  const [kind, setKind] = useState("");
  const [category, setCategory] = useState("");
  const [q, setQ] = useState("");

  useEffect(() => {
    const timer = setTimeout(() => {
      fetch(`/api/items?kind=${kind}&q=${encodeURIComponent(q)}`)
        .then((r) => r.json())
        .then((data) => setItems(Array.isArray(data) ? data : []));
    }, 250);
    return () => clearTimeout(timer);
  }, [kind, q]);

  const visibleItems = category
    ? items.filter((item) => item.category?.toLowerCase() === category.toLowerCase())
    : items;

  return (<>
    <motion.section className="hero" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }}>
      <h1>Lost something? Found something?</h1>
      <p>Report an item and help it return to its rightful owner.</p>
    </motion.section>

    <section className="category-section">
      <div className="section-heading">
        <div><span className="eyebrow">Explore</span><h2>Browse by Category</h2></div>
        <p>Find what you are looking for faster by browsing organized categories.</p>
      </div>
      <div className="category-grid">
        {categories.map((entry, i) => {
          const count = items.filter((item) => item.category?.toLowerCase() === entry.name.toLowerCase()).length;
          const active = category === entry.name;
          return (
            <motion.button
              type="button"
              key={entry.name}
              className={`category-card ${active ? "active" : ""}`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.04 }}
              onClick={() => setCategory(active ? "" : entry.name)}
            >
              <span className={`category-icon ${entry.tone}`}>{entry.icon}</span>
              <b>{entry.name}</b>
              <span className="category-description">{entry.description}</span>
              <span className="category-count">{count} {count === 1 ? "item" : "items"}</span>
              <small className="category-action">{active ? "Showing items" : "View items"}</small>
              <span
                role="link"
                tabIndex={0}
                className="category-add-link"
                onClick={(event) => { event.stopPropagation(); window.location.href = `/report?kind=found&category=${encodeURIComponent(entry.name)}`; }}
                onKeyDown={(event) => { if (event.key === "Enter") window.location.href = `/report?kind=found&category=${encodeURIComponent(entry.name)}`; }}
              >+ Add item</span>
            </motion.button>
          );
        })}
      </div>
    </section>

    <section className="items-section">
      <div className="search-row">
        <input placeholder="Search lost and found items..." value={q} onChange={(e) => setQ(e.target.value)} />
        <div className="kind-filter">
          {["", "lost", "found"].map((entry) => (
            <button key={entry} type="button" className={kind === entry ? "" : "ghost"} onClick={() => setKind(entry)}>
              {entry || "All"}
            </button>
          ))}
        </div>
      </div>

      <motion.div className="grid" layout>
        <AnimatePresence>{visibleItems.map((it, i) => (
          <motion.div key={it._id} layout initial={{ opacity: 0, y: 30, scale: 0.95 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }} transition={{ delay: i * 0.04 }} whileHover={{ y: -5 }}>
            <Link href={`/items/${it._id}`} className="card item-card">
              {it.photo ? <img src={it.photo} alt={it.title} /> : <div className="hero-img"><span>Item Photo</span></div>}
              <p><span className={`tag ${it.kind}`}>{it.kind}</span> <span className="tag">{it.status}</span></p>
              <b>{it.title}</b><div className="mut">{it.location || "Location not specified"}</div>
            </Link>
          </motion.div>
        ))}</AnimatePresence>
      </motion.div>
      {!visibleItems.length && <p className="empty-state">No items found. Try another search or category.</p>}
    </section>
  </>);
}
