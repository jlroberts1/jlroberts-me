/** stop_reason, the blog. Linked from the nav, the /blog page and the footer. */
export const STOP_REASON_URL = "https://stopreason.dev";

type UmamiData = Record<string, string | number | boolean>;

declare global {
  interface Window {
    umami?: { track: (event: string, data?: UmamiData) => void };
  }
}

/**
 * Record a custom Umami event from client code. Links use data-umami-event
 * attributes instead (no JS needed). A no-op until the Umami script has loaded.
 */
export function track(event: string, data?: UmamiData) {
  if (typeof window !== "undefined") window.umami?.track(event, data);
}
