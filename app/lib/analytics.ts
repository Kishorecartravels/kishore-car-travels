// app/lib/analytics.ts — Google Tag Manager + conversion dataLayer events
// Container: GTM-P63NG559 (Kishore Car Travels)
export const GTM_ID = "GTM-P63NG559";

declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[];
  }
}

export function pushDataLayer(event: Record<string, unknown>) {
  if (typeof window === "undefined") return;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push(event);
}

/** Booking form (QuickEnquiry) successfully submitted. No personal data sent. */
export function trackBookingFormSubmit(details: {
  tripType: string;
  vehicle: string;
}) {
  pushDataLayer({
    event: "booking_form_submit",
    form_name: "quick_enquiry",
    trip_type: details.tripType,
    vehicle: details.vehicle,
    page_path: window.location.pathname,
  });
}

/**
 * One delegated listener covers every Call (tel:) and WhatsApp (wa.me)
 * button on every page — navbar, hero, cards, footer, FAB, mobile bar —
 * without editing each component. Capture phase so the event is pushed
 * before the browser leaves for the dialer / WhatsApp.
 */
export function installConversionClickTracking() {
  const onClick = (e: MouseEvent) => {
    const target = e.target as Element | null;
    const anchor = target?.closest?.("a[href]") as HTMLAnchorElement | null;
    if (!anchor) return;
    const href = anchor.getAttribute("href") || "";
    const linkText = (anchor.textContent || "").trim().replace(/\s+/g, " ").slice(0, 80);
    if (href.startsWith("tel:")) {
      pushDataLayer({
        event: "phone_click",
        link_url: href,
        phone_number: href.replace("tel:", ""),
        link_text: linkText,
        page_path: window.location.pathname,
      });
    } else if (
      href.includes("wa.me/") ||
      href.includes("api.whatsapp.com") ||
      href.includes("web.whatsapp.com")
    ) {
      pushDataLayer({
        event: "whatsapp_click",
        link_url: href.split("?")[0], // strip prefilled message text
        link_text: linkText,
        page_path: window.location.pathname,
      });
    }
  };
  document.addEventListener("click", onClick, true);
  return () => document.removeEventListener("click", onClick, true);
}
