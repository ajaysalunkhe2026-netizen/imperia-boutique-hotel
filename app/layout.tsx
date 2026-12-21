import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Imperia Boutique Hotel | A Refined Stay in Navi Mumbai",
  description:
    "Discover thoughtful comfort and refined hospitality at Imperia Boutique Hotel, Rabale, Navi Mumbai.",
  metadataBase: new URL("https://imperiaboutiquehotel.in"),
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
