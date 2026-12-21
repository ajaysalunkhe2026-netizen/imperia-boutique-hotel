import type { Metadata, Viewport } from "next";
import "./globals.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://example.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: "Imperia Boutique Hotel", template: "%s | Imperia Boutique Hotel" },
  description: "Discover refined comfort and thoughtful hospitality at Imperia Boutique Hotel.",
  robots: { index: true, follow: true }
};
export const viewport: Viewport = {
  width: "device-width", initialScale: 1, themeColor: "#f7f5f0"
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
