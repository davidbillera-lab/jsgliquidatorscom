import { canTrack, onConsentChange } from "@/lib/consent";

export const META_PIXEL_ID = "891075880121488";

// Only the queue stub runs before permission; no initialization or transmission.
export const metaPixelBootstrap = `!function(f,n){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[]}(window);`;

type PixelWindow = Window & { fbq?: (...args: unknown[]) => void };
let initialized = false;
let loading = false;
const reportedLeads = new Set<string>();

async function ensurePixel(): Promise<boolean> {
  if (typeof window === "undefined" || !(await canTrack("advertising"))) return false;
  const pixel = (window as PixelWindow).fbq;
  if (!pixel) return false;
  if (!initialized) {
    pixel("init", META_PIXEL_ID, {}, { agent: "lovable" });
    initialized = true;
  }
  pixel("consent", "grant");
  if (!loading) {
    loading = true;
    const load = async () => {
      if (!(await canTrack("advertising"))) { loading = false; return; }
      const script = document.createElement("script");
      script.async = true;
      script.src = "https://connect.facebook.net/en_US/fbevents.js";
      document.head.appendChild(script);
    };
    if (document.readyState === "complete") window.setTimeout(() => void load(), 1500);
    else window.addEventListener("load", () => window.setTimeout(() => void load(), 1500), { once: true });
  }
  return true;
}

export async function trackMetaPageView() {
  if (await ensurePixel()) (window as PixelWindow).fbq?.("track", "PageView");
}

/** Standard Lead: confirmed evaluation inquiry only, never a click or a pitch. */
export async function trackEvaluationLead(result: { success: boolean; leadEventId?: string }) {
  try {
    const id = result.leadEventId;
    if (!result.success || !id || reportedLeads.has(id)) return;
    if (!(await ensurePixel()) || reportedLeads.has(id)) return;
    reportedLeads.add(id);
    (window as PixelWindow).fbq?.("track", "Lead", { content_name: "Evaluation request" }, { eventID: id });
  } catch {
    // Tracking must never turn a completed inquiry into a failed form.
  }
}

export function subscribeMetaConsent() {
  return onConsentChange(() => {
    void canTrack("advertising").then((allowed) => {
      if (!allowed) (window as PixelWindow).fbq?.("consent", "revoke");
      // Do not replay page views or leads blocked before acceptance.
    });
  });
}
