import type { Metadata } from "next";
import "./globals.css";
import { SiteHeader } from "@/components/navbar/site-header";
import { SiteFooter } from "@/components/footer/site-footer";

export const metadata: Metadata = {
  title: "Purl Musee | Handmade Crochet",
  description: "Handmade crochet flowers, wearable art and thoughtful gifts.",
  icons: {
    icon: "/purlmusee-logo-mark.svg",
    shortcut: "/purlmusee-logo-mark.svg",
    apple: "/purlmusee-logo-mark.svg",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <SiteHeader />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
