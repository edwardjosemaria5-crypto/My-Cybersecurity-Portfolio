import { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  Check,
  Download,
  ExternalLink,
  Lock,
  LogOut,
  RotateCcw,
  Save,
  Upload,
} from "lucide-react";
import { useContent } from "../cms/ContentContext";
import { ADMIN_SECTIONS, ADMIN_SETTINGS } from "../cms/schema";
import {
  CheckInput,
  ColorInput,
  Field,
  ImageField,
  NumberInput,
  Repeater,
  RowTable,
  StringList,
  TextArea,
  TextInput,
} from "../cms/fields";
import { isAuthed, setAuthed } from "../cms/store";

function makeEmpty(fields) {
  const out = {};
  fields.forEach((fld) => {
    switch (fld.type) {
      case "number":
        out[fld.key] = 0;
        break;
      case "bool":
        out[fld.key] = false;
        break;
      case "strings":
        out[fld.key] = [];
        break;
      case "list":
        out[fld.key] = [];
        break;
      case "rows":
        out[fld.key] = [];
        break;
      case "color":
        out[fld.key] = "#fbbf24";
        break;
      case "group":
        out[fld.key] = makeEmpty(fld.fields);
        break;
      default:
        out[fld.key] = "";
    }
  });
  return out;
}

function GroupFields({ fields, value, onChange, path = [] }) {
  return (
    <div className="admin-fields">
      {fields.map((fld) => (
        <FieldRenderer key={[...path, fld.key].join(".")} field={fld} value={value?.[fld.key]} onChange={(v) => onChange({ ...(value || {}), [fld.key]: v })} path={[...path, fld.key]} />
      ))}
    </div>
  );
}

function FieldRenderer({ field, value, onChange, path = [] }) {
  switch (field.type) {
    case "text":
      return <Field label={field.label}><TextInput value={value} onChange={onChange} /></Field>;
    case "textarea":
      return <Field label={field.label}><TextArea value={value} onChange={onChange} /></Field>;
    case "number":
      return <Field label={field.label}><NumberInput value={value} onChange={onChange} /></Field>;
    case "color":
      return <Field label={field.label}><ColorInput value={value} onChange={onChange} /></Field>;
    case "bool":
      return (
        <Field label={field.label}>
          <CheckInput value={value} onChange={onChange} />
        </Field>
      );
    case "strings":
      return <Field label={field.label}><StringList value={value} onChange={onChange} /></Field>;
    case "rows":
      return <Field label={field.label}><RowTable value={value} onChange={onChange} cols={field.cols} /></Field>;
    case "image":
      return <Field label={field.label}><ImageField value={value} onChange={onChange} /></Field>;
    case "group":
      return (
        <div className="admin-group">
          <div className="admin-group-title">{field.label}</div>
          <GroupFields fields={field.fields} value={value || {}} onChange={onChange} path={path} />
        </div>
      );
    case "list":
      return (
        <Field label={field.label}>
          <Repeater
            items={value}
            onChange={onChange}
            addLabel={`Add ${field.label.toLowerCase()}`}
            addEmpty={() => makeEmpty(field.item.fields)}
            renderItem={(item, i) => (
              <GroupFields fields={field.item.fields} value={item} onChange={(v) => onChange((value || []).map((it, j) => (j === i ? v : it)))} path={[...path, i]} />
            )}
          />
        </Field>
      );
    default:
      return null;
  }
}

function SectionEditor({ section }) {
  const { doc, setSection } = useContent();
  const value = doc[section.key];
  const onChange = (v) => setSection(section.key, v);

  return (
    <>
      <div className="admin-card-head">
        <h2>{section.label}</h2>
        {section.hint ? <p>{section.hint}</p> : null}
      </div>
      {section.type === "strings" ? (
        <div className="admin-fields">
          <Field label={section.label}>
            <StringList value={value} onChange={onChange} />
          </Field>
        </div>
      ) : section.type === "list" ? (
        <Repeater
          items={value}
          onChange={onChange}
          addLabel={`Add ${section.label.toLowerCase()}`}
          addEmpty={() => makeEmpty(section.item.fields)}
          renderItem={(item, i) => (
            <GroupFields fields={section.item.fields} value={item} onChange={(v) => onChange((value || []).map((it, j) => (j === i ? v : it)))} />
          )}
        />
      ) : (
        <GroupFields fields={section.fields} value={value || {}} onChange={onChange} />
      )}
    </>
  );
}

function SettingsTab() {
  const { doc, setSection, save, reset, exportJSON, importJSON, dirty } = useContent();
  const fileRef = useRef(null);
  const [pw, setPw] = useState(doc.admin?.password ?? "");
  const [message, setMessage] = useState("");

  const flash = (msg) => {
    setMessage(msg);
    setTimeout(() => setMessage(""), 2500);
  };

  const downloadBackup = () => {
    const blob = new Blob([exportJSON()], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `portfolio-content-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    flash("Backup downloaded");
  };

  const handleImport = async (file) => {
    if (!file) return;
    try {
      const raw = await file.text();
      if (importJSON(raw)) flash("Content imported — press Save to persist");
      else flash("Import failed: invalid JSON");
    } catch {
      flash("Import failed: could not read file");
    } finally {
      if (fileRef.current) fileRef.current.value = "";
    }
  };

  const handleReset = () => {
    if (window.confirm("Reset ALL content to the original defaults? This cannot be undone.")) {
      reset();
      flash("Reset to defaults — press Save to persist");
    }
  };

  const savePassword = () => {
    const next = { ...doc, admin: { ...doc.admin, password: pw || "" } };
    setSection("admin", next.admin);
    if (save(next)) flash("Password saved");
  };

  return (
    <>
      <div className="admin-card-head">
        <h2>Settings</h2>
        <p>Admin password and content data management.</p>
      </div>
      <div className="admin-fields">
        <Field label="Admin password" hint="Used to access /#/admin. Keep it secret.">
          <div className="admin-inline">
            <TextInput value={pw} onChange={setPw} />
            <button type="button" className="admin-btn" onClick={savePassword}>
              <Save size={13} /> Save password
            </button>
          </div>
        </Field>
      </div>
      <div className="admin-group">
        <div className="admin-group-title">Content data</div>
        <div className="admin-data-actions">
          <button type="button" className="admin-btn" onClick={downloadBackup}>
            <Download size={13} /> Export backup (JSON)
          </button>
          <button type="button" className="admin-btn" onClick={() => fileRef.current?.click()}>
            <Upload size={13} /> Import backup (JSON)
          </button>
          <button type="button" className="admin-btn danger" onClick={handleReset}>
            <RotateCcw size={13} /> Reset to defaults
          </button>
          <input ref={fileRef} type="file" accept="application/json,.json" hidden onChange={(e) => handleImport(e.target.files?.[0])} />
        </div>
        <p className="admin-hint">
          Content is stored in this browser (localStorage). Export a backup to move it to another
          device, or before clearing your browser data. {dirty ? "You have unsaved changes." : ""}
        </p>
      </div>
      {message ? <div className="admin-toast-inline">{message}</div> : null}
    </>
  );
}

function Login({ onLogin }) {
  const { doc } = useContent();
  const [pw, setPw] = useState("");
  const [error, setError] = useState("");

  const submit = (e) => {
    e.preventDefault();
    if (pw === (doc.admin?.password || "")) {
      setAuthed(true);
      onLogin();
    } else {
      setError("Incorrect password.");
    }
  };

  return (
    <div className="admin-login">
      <div className="admin-login-card">
        <div className="admin-login-icon">
          <Lock size={22} />
        </div>
        <h1>Content Manager</h1>
        <p>Sign in to edit, upload and publish site content.</p>
        <form onSubmit={submit}>
          <input
            type="password"
            className="admin-input"
            value={pw}
            placeholder="Admin password"
            autoFocus
            onChange={(e) => {
              setPw(e.target.value);
              setError("");
            }}
          />
          {error ? <div className="admin-error">{error}</div> : null}
          <button type="submit" className="admin-btn primary wide">
            <Lock size={13} /> Sign in
          </button>
        </form>
        <p className="admin-login-hint">
          Default password: <code>admin123</code> — change it in Settings after signing in.
        </p>
        <Link to="/" className="admin-back">
          &larr; Back to site
        </Link>
      </div>
    </div>
  );
}

export default function AdminPage() {
  const { doc, save, dirty, lastSavedAt } = useContent();
  const [authed, setAuth] = useState(isAuthed());
  const [tab, setTab] = useState(ADMIN_SECTIONS[0].key);
  const [savedFlash, setSavedFlash] = useState(false);

  useEffect(() => {
    if (!lastSavedAt) return;
    setSavedFlash(true);
    const t = setTimeout(() => setSavedFlash(false), 2200);
    return () => clearTimeout(t);
  }, [lastSavedAt]);

  const active = useMemo(() => ADMIN_SECTIONS.find((s) => s.key === tab), [tab]);

  if (!authed) return <Login onLogin={() => setAuth(true)} />;

  const handleSave = () => {
    save();
  };

  return (
    <div className="admin-page">
      <header className="admin-topbar">
        <div className="admin-topbar-left">
          <span className="admin-logo">CMS</span>
          <span className="admin-title">Content Manager</span>
        </div>
        <div className="admin-topbar-right">
          <Link to="/" className="admin-btn ghost">
            <ExternalLink size={13} /> View site
          </Link>
          <button
            type="button"
            className="admin-btn ghost"
            onClick={() => {
              setAuthed(false);
              setAuth(false);
            }}
          >
            <LogOut size={13} /> Sign out
          </button>
        </div>
      </header>
      <div className="admin-body">
        <nav className="admin-sidebar">
          {ADMIN_SECTIONS.map((s) => (
            <button key={s.key} type="button" className={tab === s.key ? "active" : ""} onClick={() => setTab(s.key)}>
              {s.label}
            </button>
          ))}
          <button type="button" className={tab === ADMIN_SETTINGS.key ? "active" : ""} onClick={() => setTab(ADMIN_SETTINGS.key)}>
            {ADMIN_SETTINGS.label}
          </button>
        </nav>
        <main className="admin-content">
          <div className="admin-card">
            {active ? <SectionEditor key={active.key} section={active} /> : <SettingsTab />}
          </div>
        </main>
      </div>
      <div className={`admin-savebar${dirty ? " dirty" : ""}`}>
        <div className="admin-savebar-info">
          {dirty ? (
            <span className="admin-dirty-dot" />
          ) : (
            <span className="admin-clean-dot" />
          )}
          {dirty ? "You have unsaved changes" : "All changes saved"}
        </div>
        <button type="button" className={`admin-btn primary${dirty ? "" : " disabled"}`} onClick={handleSave} disabled={!dirty}>
          <Save size={13} /> Save changes
        </button>
        {savedFlash ? (
          <span className="admin-saved-flash">
            <Check size={13} /> Saved
          </span>
        ) : null}
      </div>
    </div>
  );
}