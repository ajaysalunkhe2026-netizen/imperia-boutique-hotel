export function trackWhatsAppBookingClick(location: string) {
  if (typeof window === "undefined") return;
  const analyticsWindow = window as Window & { gtag?: (...args: unknown[]) => void };
  analyticsWindow.gtag?.("event", "whatsapp_booking_click", {
    event_category: "booking",
    event_label: location
  });
}
