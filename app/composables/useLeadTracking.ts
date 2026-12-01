export type LeadEvent =
  | "whatsapp_click"
  | "phone_click"
  | "whatsapp_form_submit";

export function useLeadTracking() {
  function trackLead(event: LeadEvent, location: string) {
    if (!import.meta.client) return;

    const win = window as Window & {
      dataLayer?: Array<Record<string, unknown>>;
    };

    win.dataLayer ??= [];
    win.dataLayer.push({
      event,
      lead_location: location,
      page_path: window.location.pathname,
    });
  }

  return { trackLead };
}
