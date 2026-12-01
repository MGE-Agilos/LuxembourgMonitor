// Shareable state of the "Où vivre ?" page in the URL (?hub=…&size=…&ten=…&lang=…), used by the kiosk QR code so
// that a visitor finds their own ranking on their phone. Pure functions, testable with node --test.
import { HUBS, SIZES } from "./ouvivre.js";

const TENURES = ["rent", "buy"];

// {hub, size, tenure} from a query string; invalid or missing values are left out.
export function parseShareState(search) {
  const q = new URLSearchParams(search || "");
  const out = {};
  const hub = q.get("hub");
  if (HUBS.includes(hub)) out.hub = hub;
  const size = Number(q.get("size"));
  if (SIZES.includes(size)) out.size = size;
  const ten = q.get("ten");
  if (TENURES.includes(ten)) out.tenure = ten;
  return out;
}

// Public URL for the phone: the home with the visitor's choices, or the page they are looking at.
export function shareUrl(base, { hash = "", hub, size, tenure, lang } = {}) {
  const q = new URLSearchParams();
  const home = !hash || hash === "#/" || hash === "#";
  if (home) {
    if (HUBS.includes(hub)) q.set("hub", hub);
    if (SIZES.includes(size)) q.set("size", String(size));
    if (TENURES.includes(tenure)) q.set("ten", tenure);
  }
  if (lang === "fr" || lang === "en") q.set("lang", lang);
  const qs = q.toString();
  return `${base}${qs ? `?${qs}` : ""}${home ? "" : hash}`;
}
