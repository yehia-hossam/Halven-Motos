import type { Metadata, Viewport } from "next";
import { site } from "@/config/site";
import { themeVars } from "@/config/theme";
import { Shell } from "@/components/layout/Shell";
import "@/styles/globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name} — ${site.tagline}`, template: `%s | ${site.name}` },
  description: site.description,
  openGraph: { title: site.name, description: site.description, url: site.url, siteName: site.name, type: "website" },
};
export const viewport: Viewport = { themeColor: "#0b0b10", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" style={themeVars}>
      <body>
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-accent focus:px-4 focus:py-2">Skip to content</a>
        <Shell>{children}</Shell>
      </body>
    </html>
  );
}
