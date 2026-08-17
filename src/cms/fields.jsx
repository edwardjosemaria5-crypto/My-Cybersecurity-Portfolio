import { useRef, useState } from "react";
import { ArrowDown, ArrowUp, Plus, Trash2, Upload, X } from "lucide-react";
import { readImage } from "./store";

export function Field({ label, children, hint }) {
  return (
    <div className="admin-field">
      <label className="admin-label">{label}</label>
      {children}
      {hint ? <div className="admin-hint">{hint}</div> : null}
    </div>
  );
}

export function TextInput({ value, onChange, placeholder }) {
  return (
    <input
      type="text"
      className="admin-input"
      value={value ?? ""}
      placeholder={placeholder}
      onChange={(e) => onChange(e.target.value)}
    />
  );
}

export function TextArea({ value, onChange, rows = 4 }) {
  return (
    <textarea
      className="admin-input admin-textarea"
      rows={rows}
      value={value ?? ""}
      onChange={(e) => onChange(e.target.value)}
    />
  );
}

export function NumberInput({ value, onChange }) {
  return (
    <input
      type="number"
      className="admin-input admin-input-sm"
      value={value ?? 0}
      onChange={(e) => onChange(Number(e.target.value))}
    />
  );
}

export function ColorInput({ value, onChange }) {
  return (
    <div className="admin-color">
      <input type="color" className="admin-color-swatch" value={isHex(value) ? value : "#000000"} onChange={(e) => onChange(e.target.value)} />
      <input type="text" className="admin-input" value={value ?? ""} onChange={(e) => onChange(e.target.value)} />
    </div>
  );
}

export function CheckInput({ value, onChange, label }) {
  return (
    <label className="admin-check">
      <input type="checkbox" checked={!!value} onChange={(e) => onChange(e.target.checked)} />
      <span>{label ?? "Enabled"}</span>
    </label>
  );
}

function isHex(v) {
  return typeof v === "string" && /^#[0-9a-fA-F]{3,8}$/.test(v);
}

export function StringList({ value, onChange }) {
  const [draft, setDraft] = useState("");
  const items = Array.isArray(value) ? value : [];

  const add = () => {
    const t = draft.trim();
    if (!t) return;
    onChange([...items, t]);
    setDraft("");
  };

  return (
    <div className="admin-strings">
      <div className="admin-chips">
        {items.map((item, i) => (
          <span className="admin-chip" key={`${item}-${i}`}>
            {item}
            <button type="button" onClick={() => onChange(items.filter((_, j) => j !== i))} aria-label={`Remove ${item}`}>
              <X size={12} />
            </button>
          </span>
        ))}
      </div>
      <div className="admin-chip-add">
        <input
          type="text"
          className="admin-input"
          value={draft}
          placeholder="Type an item and press Enter…"
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              e.preventDefault();
              add();
            }
          }}
        />
        <button type="button" className="admin-btn" onClick={add}>
          Add
        </button>
      </div>
    </div>
  );
}

export function RowTable({ value, onChange, cols = 2 }) {
  const rows = Array.isArray(value) ? value.map((r) => (Array.isArray(r) ? r : [])) : [];

  const setCell = (ri, ci, v) => {
    const next = rows.map((r, i) => (i === ri ? r.map((c, j) => (j === ci ? v : c)) : r));
    onChange(next);
  };

  return (
    <div className="admin-rows">
      {rows.map((row, ri) => (
        <div className="admin-row" key={ri}>
          {Array.from({ length: cols }, (_, ci) => (
            <input
              key={ci}
              type="text"
              className="admin-input"
              value={row[ci] ?? ""}
              placeholder={`Column ${ci + 1}`}
              onChange={(e) => setCell(ri, ci, e.target.value)}
            />
          ))}
          <button
            type="button"
            className="admin-icon-btn danger"
            onClick={() => onChange(rows.filter((_, i) => i !== ri))}
            aria-label="Delete row"
          >
            <Trash2 size={14} />
          </button>
        </div>
      ))}
      <button
        type="button"
        className="admin-btn"
        onClick={() => onChange([...rows, Array.from({ length: cols }, () => "")])}
      >
        <Plus size={13} /> Add row
      </button>
    </div>
  );
}

export function ImageField({ value, onChange }) {
  const inputRef = useRef(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const handleFile = async (file) => {
    if (!file) return;
    setBusy(true);
    setError("");
    try {
      const dataUrl = await readImage(file);
      onChange(dataUrl);
    } catch (err) {
      setError(err.message || "Upload failed");
    } finally {
      setBusy(false);
      if (inputRef.current) inputRef.current.value = "";
    }
  };

  return (
    <div className="admin-image">
      {value ? (
        <div className="admin-image-preview">
          <img src={value} alt="preview" />
          <button type="button" className="admin-icon-btn danger" onClick={() => onChange("")} aria-label="Remove image">
            <Trash2 size={14} />
          </button>
        </div>
      ) : (
        <div className="admin-image-empty">No image — default placeholder is used on the site.</div>
      )}
      <div className="admin-image-actions">
        <button type="button" className="admin-btn" onClick={() => inputRef.current?.click()} disabled={busy}>
          <Upload size={13} /> {busy ? "Processing…" : value ? "Replace image" : "Upload image"}
        </button>
        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          hidden
          onChange={(e) => handleFile(e.target.files?.[0])}
        />
      </div>
      {error ? <div className="admin-error">{error}</div> : null}
    </div>
  );
}

export function Repeater({ items, onChange, renderItem, addLabel = "Add item", addEmpty }) {
  const list = Array.isArray(items) ? items : [];

  const move = (i, dir) => {
    const j = i + dir;
    if (j < 0 || j >= list.length) return;
    const next = [...list];
    [next[i], next[j]] = [next[j], next[i]];
    onChange(next);
  };

  return (
    <div className="admin-repeater">
      {list.map((item, i) => (
        <div className="admin-repeater-item" key={i}>
          <div className="admin-repeater-head">
            <span className="admin-repeater-index">{i + 1}</span>
            <div className="admin-repeater-tools">
              <button type="button" className="admin-icon-btn" onClick={() => move(i, -1)} aria-label="Move up" disabled={i === 0}>
                <ArrowUp size={13} />
              </button>
              <button type="button" className="admin-icon-btn" onClick={() => move(i, 1)} aria-label="Move down" disabled={i === list.length - 1}>
                <ArrowDown size={13} />
              </button>
              <button
                type="button"
                className="admin-icon-btn danger"
                onClick={() => onChange(list.filter((_, j) => j !== i))}
                aria-label="Remove item"
              >
                <Trash2 size={13} />
              </button>
            </div>
          </div>
          <div className="admin-repeater-body">{renderItem(item, i)}</div>
        </div>
      ))}
      <button type="button" className="admin-btn" onClick={() => onChange([...list, addEmpty ? addEmpty() : {}])}>
        <Plus size={13} /> {addLabel}
      </button>
    </div>
  );
}