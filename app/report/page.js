"use client";
import { Suspense, useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { motion } from "framer-motion";

function ReportForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const urlKind = searchParams.get("kind");
  const urlCategory = searchParams.get("category");
  const [f, setF] = useState({ kind: urlKind === "lost" || urlKind === "found" ? urlKind : "found", category: urlCategory || "" });
  useEffect(() => {
    setF((current) => ({
      ...current,
      kind: urlKind === "lost" || urlKind === "found" ? urlKind : current.kind,
      category: urlCategory || current.category || ""
    }));
  }, [urlKind, urlCategory]);
  const [err, setErr] = useState("");
  const [locationStatus, setLocationStatus] = useState("");
  const useMyLocation = () => {
    if (!navigator.geolocation) {
      setLocationStatus("Location services are not supported by this browser.");
      return;
    }
    setLocationStatus("Getting your location...");
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const latitude = position.coords.latitude.toFixed(6);
        const longitude = position.coords.longitude.toFixed(6);
        setF((current) => ({ ...current, location: `Current location: ${latitude}, ${longitude}` }));
        setLocationStatus("Location added.");
      },
      (error) => {
        if (error.code === error.PERMISSION_DENIED) setLocationStatus("Location permission was denied. Enter it manually.");
        else if (error.code === error.POSITION_UNAVAILABLE) setLocationStatus("Your location is unavailable. Enter it manually.");
        else setLocationStatus("Could not get your location. Enter it manually.");
      },
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 300000 }
    );
  };
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  const setKind = (kind) => {
    setF((current) => ({ ...current, kind }));
    router.replace(`/report?kind=${kind}`, { scroll: false });
  };
  const pic = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    if (file.size > 400000) return setErr("Please keep the photo under 400 KB.");
    const r = new FileReader();
    r.onload = () => setF((p) => ({ ...p, photo: r.result }));
    r.readAsDataURL(file);
  };
  const go = async (e) => {
    e.preventDefault();
    const r = await fetch("/api/items", { method: "POST", body: JSON.stringify(f) });
    const d = await r.json();
    if (r.ok) location.href = `/items/${d.id}`;
    else setErr(d.error);
  };

  return (<motion.form onSubmit={go} className="card report-card" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}>
    <span className="eyebrow">Create a report</span>
    <h2>Report an Item</h2>
    <div className="kind-filter report-kind">{["lost", "found"].map((k) => (
      <button type="button" key={k} className={`report-kind-button ${f.kind === k ? "active" : "ghost"}`} onClick={() => setKind(k)}>{k === "lost" ? "I Lost Something" : "I Found Something"}</button>
    ))}</div>
    <label>Item title<input placeholder="Example: Black wallet" onChange={set("title")} required maxLength={100} /></label>
    <label>Category
      <select onChange={set("category")} value={f.category || ""} required>
        <option value="" disabled>Select a category</option>
        <option>Electronics</option><option>Pets</option><option>Documents</option><option>Jewelry</option>
        <option>Bags & Wallets</option><option>Keys</option><option>Clothing</option><option>Other</option>
      </select>
    </label>
    <label>Location
      <div className="location-row">
        <input value={f.location || ""} placeholder="Where was it lost or found?" onChange={set("location")} required />
        <button type="button" className="location-button" onClick={useMyLocation}>Use My Location</button>
      </div>
      {locationStatus && <small className="location-status">{locationStatus}</small>}
    </label>
    <label>Description<textarea placeholder="Add public details that do not reveal private information." onChange={set("description")} required maxLength={1000} /></label>
    <label>Photo<input type="file" accept="image/*" onChange={pic} /></label>
    {f.photo && <img className="hero-img report-photo" src={f.photo} alt="Selected item" />}
    {f.kind === "found" && (<motion.div className="verification-box" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <p className="mut"><b>Hidden verification</b><br />Only the real owner should know this detail. The answer is stored as a secure hash.</p>
      <input placeholder="Verification question" onChange={set("secretQ")} required /><input placeholder="Correct answer" onChange={set("secret")} required />
    </motion.div>)}
    {err && <p className="err">{err}</p>}<button className="submit-button">Submit Report</button>
  </motion.form>);
}

export default function Report() {
  return (
    <Suspense fallback={<p className="mut">Loading report form...</p>}>
      <ReportForm />
    </Suspense>
  );
}
