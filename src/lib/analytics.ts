export type AnalyticsEventName =
  | 'form_submit'
  | 'quote_request'
  | 'booking_click'
  | 'outbound_click'
  | 'case_study_view'
  | 'service_view'
  | 'chat_open'
  | 'chat_message'
  | 'language_change'
  | 'lead_send';

export interface AnalyticsPayload {
  [key: string]: string | number | boolean | undefined;
}

declare global {
  interface Window {
    dataLayer?: Array<Record<string, unknown>>;
  }
}

/**
 * Lightweight, vendor-agnostic analytics hook.
 * Pushes structured events to window.dataLayer (GTM/GA4 ready) and emits a
 * CustomEvent so local listeners or third-party scripts can subscribe cleanly.
 */
export function trackEvent(event: AnalyticsEventName, payload: AnalyticsPayload = {}): void {
  if (typeof window === 'undefined') return;

  const entry: Record<string, unknown> = {
    event,
    ...payload,
    page_path: window.location.pathname,
    timestamp: new Date().toISOString(),
  };

  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push(entry);

  window.dispatchEvent(new CustomEvent('aapit:analytics', { detail: entry }));
}
