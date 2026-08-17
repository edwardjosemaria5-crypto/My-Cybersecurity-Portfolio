import { createContext, useCallback, useContext, useMemo, useState } from "react";
import { buildDefaults, clearDoc, loadDoc, saveDoc } from "./store";

const ContentContext = createContext(null);

export function ContentProvider({ children }) {
  const defaults = useMemo(buildDefaults, []);

  const [doc, setDoc] = useState(() => {
    const saved = loadDoc();
    if (!saved) return defaults;
    const merged = { ...defaults };
    Object.keys(defaults).forEach((key) => {
      if (saved[key] !== undefined) merged[key] = saved[key];
    });
    merged.admin = { ...defaults.admin, ...(saved.admin || {}) };
    return merged;
  });

  const [dirty, setDirty] = useState(false);
  const [lastSavedAt, setLastSavedAt] = useState(null);

  const setSection = useCallback((key, value) => {
    setDoc((d) => ({ ...d, [key]: value }));
    setDirty(true);
  }, []);

  const save = useCallback(
    (override) => {
      const toSave = override || doc;
      try {
        saveDoc(toSave);
        setDirty(false);
        setLastSavedAt(Date.now());
        return true;
      } catch (err) {
        console.error("Failed to save CMS content:", err);
        return false;
      }
    },
    [doc]
  );

  const reset = useCallback(() => {
    clearDoc();
    setDoc(defaults);
    setDirty(false);
  }, [defaults]);

  const exportJSON = useCallback(() => JSON.stringify(doc, null, 2), [doc]);

  const importJSON = useCallback(
    (raw) => {
      try {
        const parsed = JSON.parse(raw);
        if (!parsed || typeof parsed !== "object") return false;
        const merged = { ...defaults };
        Object.keys(defaults).forEach((key) => {
          if (parsed[key] !== undefined) merged[key] = parsed[key];
        });
        merged.admin = { ...defaults.admin, ...(parsed.admin || {}) };
        setDoc(merged);
        setDirty(true);
        return true;
      } catch {
        return false;
      }
    },
    [defaults]
  );

  const value = useMemo(
    () => ({ doc, setSection, save, reset, exportJSON, importJSON, dirty, lastSavedAt }),
    [doc, setSection, save, reset, exportJSON, importJSON, dirty, lastSavedAt]
  );

  return <ContentContext.Provider value={value}>{children}</ContentContext.Provider>;
}

export function useContent() {
  const ctx = useContext(ContentContext);
  if (!ctx) throw new Error("useContent must be used inside <ContentProvider>");
  return ctx;
}