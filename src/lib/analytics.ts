type Params = Record<string, string | number | boolean | undefined>;

/**
 * Push an analytics event only when the visitor accepted analytics cookies.
 * Safe to call on the server or before consent.
 */
export function trackEvent(name: string, params: Params = {}) {
  if (typeof window === "undefined") return;
  try {
    if (window.localStorage.getItem("arch-consent") !== "accepted") return;
    const w = window as unknown as { dataLayer?: unknown[] };
    if (!Array.isArray(w.dataLayer)) return;
    w.dataLayer.push({ event: name, ...params });
  } catch {
    // Storage can be blocked; analytics must never break the page.
  }
}
