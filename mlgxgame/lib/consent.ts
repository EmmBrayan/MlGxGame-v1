// Retient le choix du visiteur dans son navigateur (localStorage)
export type Consent = "granted" | "denied" | "unset";

const KEY = "mlgxgame-cookies";
const EVENT = "mlgxgame-consent";

export function getConsent(): Consent {
  try {
    const v = localStorage.getItem(KEY);
    return v === "granted" || v === "denied" ? v : "unset";
  } catch {
    return "unset";
  }
}

export function setConsent(value: Consent) {
  try {
    if (value === "unset") localStorage.removeItem(KEY);
    else localStorage.setItem(KEY, value);
  } catch {}
  window.dispatchEvent(new Event(EVENT)); // prévient les composants qui écoutent
}

export function subscribeConsent(callback: () => void) {
  window.addEventListener(EVENT, callback);
  return () => window.removeEventListener(EVENT, callback);
}