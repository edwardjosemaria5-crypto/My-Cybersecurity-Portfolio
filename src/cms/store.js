import {
  profile,
  heroDefaults,
  aboutDefaults,
  contactDefaults,
  footerDefaults,
  heroStats,
  services,
  skillCategories,
  tools,
  journey,
  projects,
  featuredWork,
  modules,
  verdictBands,
  securityControls,
  testResults,
  screenshots,
  pentestMethods,
  pentestFindings,
  DEFAULT_ADMIN_PASSWORD,
} from "../data/content";

export const STORAGE_KEY = "portfolio-cms-v1";
export const AUTH_KEY = "portfolio-cms-auth";

function clone(value) {
  return JSON.parse(JSON.stringify(value));
}

export function buildDefaults() {
  return {
    profile: clone(profile),
    hero: clone(heroDefaults),
    stats: clone(heroStats),
    about: clone(aboutDefaults),
    services: clone(services),
    skillCategories: clone(skillCategories),
    tools: clone(tools),
    journey: clone(journey),
    projects: clone(projects),
    featuredWork: clone(featuredWork),
    contact: clone(contactDefaults),
    footer: clone(footerDefaults),
    cybershield: {
      modules: clone(modules),
      verdictBands: clone(verdictBands),
      securityControls: clone(securityControls),
      testResults: clone(testResults),
      screenshots: clone(screenshots),
    },
    pentest: {
      methods: clone(pentestMethods),
      findings: clone(pentestFindings),
    },
    admin: { password: DEFAULT_ADMIN_PASSWORD },
  };
}

export function loadDoc() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === "object" ? parsed : null;
  } catch {
    return null;
  }
}

export function saveDoc(doc) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(doc));
}

export function clearDoc() {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    /* ignore */
  }
}

export function isAuthed() {
  try {
    return sessionStorage.getItem(AUTH_KEY) === "1";
  } catch {
    return false;
  }
}

export function setAuthed(value) {
  try {
    if (value) sessionStorage.setItem(AUTH_KEY, "1");
    else sessionStorage.removeItem(AUTH_KEY);
  } catch {
    /* ignore */
  }
}

export function readImage(file, maxDim = 1400, quality = 0.82) {
  return new Promise((resolve, reject) => {
    if (!file || !file.type.startsWith("image/")) {
      reject(new Error("Please choose an image file"));
      return;
    }
    const reader = new FileReader();
    reader.onerror = () => reject(new Error("Could not read file"));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error("Could not decode image"));
      img.onload = () => {
        const scale = Math.min(1, maxDim / Math.max(img.width, img.height));
        const w = Math.max(1, Math.round(img.width * scale));
        const h = Math.max(1, Math.round(img.height * scale));
        const canvas = document.createElement("canvas");
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext("2d");
        ctx.fillStyle = "#0e0e13";
        ctx.fillRect(0, 0, w, h);
        ctx.drawImage(img, 0, 0, w, h);
        resolve(canvas.toDataURL("image/jpeg", quality));
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  });
}