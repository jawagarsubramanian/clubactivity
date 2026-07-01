import React from "react";
import { Pencil, Trash2 } from "lucide-react";
import { daysUntil, fmtDate } from "../utils/date";

const C = {
  panel: "#ffffff",
  line: "#e8dcf0",
  cyan: "#9fb8ea",
  amber: "#ffc98f",
  text: "#4a4160",
  muted: "#8a7ba3",
  danger: "#f4a3a8",
  good: "#a3ddb8",
};

const mono = { fontFamily: "'IBM Plex Mono', ui-monospace, monospace" };
const display = { fontFamily: "'Space Grotesk', sans-serif" };

function Badge({ children, tone }) {
  const toneColor = tone === "soon" ? C.amber : tone === "today" ? C.good : C.muted;
  return (
    <span
      style={{
        ...mono,
        fontSize: 10,
        padding: "2px 8px",
        borderRadius: 10,
        border: `1px solid ${toneColor}`,
        color: toneColor,
      }}
    >
      {children}
    </span>
  );
}

const iconBtnStyle = {
  ...mono,
  background: "none",
  border: `1px solid ${C.line}`,
  color: C.muted,
  borderRadius: 6,
  padding: "4px 8px",
  fontSize: 11,
  cursor: "pointer",
};

export default function EventCard({ e, onEdit, onDelete }) {
  const d = daysUntil(e.date);
  const isPast = d < 0;
  let tone = "default";
  let label = `${d} days`;
  if (d === 0) {
    tone = "today";
    label = "Today";
  } else if (d > 0 && d <= 7) {
    tone = "soon";
    label = `${d} days`;
  } else if (isPast) {
    label = "Completed";
  }

  return (
    <div
      style={{
        background: C.panel,
        border: `1px solid ${C.line}`,
        borderRadius: 10,
        padding: "14px 16px",
        opacity: isPast ? 0.45 : 1,
        transition: "border-color .15s",
      }}
      onMouseEnter={(ev) => (ev.currentTarget.style.borderColor = C.cyan)}
      onMouseLeave={(ev) => (ev.currentTarget.style.borderColor = C.line)}
    >
      <h3 style={{ ...display, fontSize: 14, margin: "0 0 4px", color: C.text, fontWeight: 600 }}>{e.name}</h3>
      <p style={{ fontSize: 12.5, color: C.muted, margin: "0 0 10px", lineHeight: 1.4 }}>{e.desc}</p>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", ...mono, fontSize: 12 }}>
        <span style={{ color: C.cyan }}>{fmtDate(e.date)}</span>
        <Badge tone={tone}>{label}</Badge>
      </div>
      <div style={{ display: "flex", gap: 6, marginTop: 10 }}>
        <button onClick={() => onEdit(e.id)} style={iconBtnStyle}>
          <Pencil size={12} style={{ marginRight: 4, verticalAlign: -2 }} />Edit
        </button>
        <button onClick={() => onDelete(e.id)} style={{ ...iconBtnStyle, color: C.danger, borderColor: C.line }}>
          <Trash2 size={12} style={{ marginRight: 4, verticalAlign: -2 }} />Remove
        </button>
      </div>
    </div>
  );
}
