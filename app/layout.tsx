import "@/app/globals.css";
import type { Metadata } from "next";
import { dmSans, instrumentSerif, plexMono } from "@/lib/fonts";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: { default: siteConfig.name, template: "%s" },
  metadataBase: new URL(siteConfig.url),
  description: siteConfig.description,
  keywords: ["business process automation", "workflow automation", "systems integration", "AI-assisted workflows", "marketing agency automation", "CRM automation"],
  openGraph: { type: "website", locale: "en_US", url: siteConfig.url, title: siteConfig.name, description: siteConfig.description, siteName: "Nahmaa" },
  twitter: { card: "summary", title: siteConfig.name, description: siteConfig.description },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" style={{ colorScheme: "light" }}><body className={dmSans.variable + " " + instrumentSerif.variable + " " + plexMono.variable + " bg-background font-sans antialiased"}>{children}</body></html>;
}
