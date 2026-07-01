import React, { useEffect, useState } from "react";
import { X } from "lucide-react";

const CLUBS = [
  { id: "IEEE TEMS", motto: "Innovate • Inspire • Impact", faculty: "Mr. S. Jawagar", coords: ["Harikrishna", "Sarvesh", "Dharnesh"] },
  { id: "ALGOGEN", motto: "Code • Create • Compete • Conquer", faculty: "Mr. S. Jawagar", coords: ["Harikrishna", "Sarvesh", "Dharnesh"] },
  { id: "INFINITUM", motto: "Imagine • Innovate • Implement", faculty: "Ms. T.N. Charanya", coords: ["Ashmitha", "Sugash", "Gokul"] },
  { id: "INNOVIX", motto: "Discover • Research • Innovate", faculty: "Dr. D. Lita Pansy", coords: ["Rajashree", "Sairam", "Varsha"] },
];

const C = {
  panel: "#ffffff",
  panel2: "#f7f0fa",
  line: "#e8dcf0",
  cyan: "#9fb8ea",
  text: "#4a4160",
  muted: "#8a7ba3",
};

const mono = { fontFamily: "'IBM Plex Mono', ui-monospace, monospace" };
const display = { fontFamily: "'Space Grotesk', sans-serif" };

function btnStyle(primary) {
  return {
    ...mono,
    fontSize: 12,
    letterSpacing: "0.03em",
    background: primary ? C.cyan : C.panel,
    border: `1px solid ${primary ? C.cyan : C.line}`,
    color: primary ? "#04141c" : C.text,
    padding: "10px 16px",
    borderRadius: 8,
    cursor: "pointer",
    fontWeight: primary ? 600 : 400,
  };
}

export default function EventModal({ open, initial, onClose, onSave }) {
  const [club, setClub] = useState(CLUBS[0].id);
  const [sem, setSem] = useState("ODD");
  const [name, setName] = useState("");
  const [desc, setDesc] = useState("");
  const [date, setDate] = useState("");

  useEffect(() => {
    if (initial) {
      setClub(initial.club);
      setSem(initial.sem);
      setName(initial.name);
      setDesc(initial.desc || "");
      setDate(initial.date);
    } else {
      setClub(CLUBS[0].id);
      setSem("ODD");
      setName("");
      setDesc("");
      setDate("");
    }
  }, [initial, open]);

  if (!open) return null;

  const fieldStyle = {
    width: "100%",
    background: C.panel2,
    border: `1px solid ${C.line}`,
    borderRadius: 7,
    color: C.text,
    padding: "9px 10px",
    fontSize: 13,
    fontFamily: "Inter, sans-serif",
  };
  const labelStyle = { display: "block", fontSize: 11, color: C.muted, ...mono, letterSpacing: "0.05em", textTransform: "uppercase", marginBottom: 6 };

  return (
    <div
      style={{ position: "fixed", inset: 0, background: "rgba(4,10,20,0.7)", backdropFilter: "blur(3px)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 50, padding: 20 }}
      onClick={(ev) => {
        if (ev.target === ev.currentTarget) onClose();
      }}
    >
      <div style={{ background: C.panel, border: `1px solid ${C.line}`, borderRadius: 14, padding: 26, maxWidth: 440, width: "100%" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
          <h3 style={{ ...display, margin: 0, fontSize: 18, color: C.text }}>{initial ? "Edit activity" : "Add activity"}</h3>
          <button onClick={onClose} style={{ background: "none", border: "none", color: C.muted, cursor: "pointer" }}><X size={18} /></button>
        </div>
        <form
          onSubmit={(ev) => {
            ev.preventDefault();
            if (!name.trim() || !date) return;
            onSave({ id: initial ? initial.id : "ev" + Date.now(), club, sem, name: name.trim().toUpperCase(), desc: desc.trim(), date });
          }}
        >
          <div style={{ marginBottom: 14 }}>
            <label style={labelStyle}>Club</label>
            <select value={club} onChange={(e) => setClub(e.target.value)} style={fieldStyle}>
              {CLUBS.map((c) => <option key={c.id} value={c.id}>{c.id}</option>)}
            </select>
          </div>
          <div style={{ marginBottom: 14 }}>
            <label style={labelStyle}>Semester</label>
            <select value={sem} onChange={(e) => setSem(e.target.value)} style={fieldStyle}>
              <option value="ODD">ODD Semester</option>
              <option value="EVEN">EVEN Semester</option>
            </select>
          </div>
          <div style={{ marginBottom: 14 }}>
            <label style={labelStyle}>Activity name</label>
            <input value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. CODEFEST" style={fieldStyle} required />
          </div>
          <div style={{ marginBottom: 14 }}>
            <label style={labelStyle}>Description</label>
            <input value={desc} onChange={(e) => setDesc(e.target.value)} placeholder="e.g. National Coding Championship" style={fieldStyle} />
          </div>
          <div style={{ marginBottom: 14 }}>
            <label style={labelStyle}>Date</label>
            <input type="date" value={date} onChange={(e) => setDate(e.target.value)} style={fieldStyle} required />
          </div>
          <div style={{ display: "flex", justifyContent: "flex-end", gap: 8, marginTop: 18 }}>
            <button type="button" onClick={onClose} style={btnStyle(false)}>Cancel</button>
            <button type="submit" style={btnStyle(true)}>Save</button>
          </div>
        </form>
      </div>
    </div>
  );
}
