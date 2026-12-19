import { Analytics } from "@vercel/analytics/next";
import type { Metadata, Viewport } from "next";
import { Funnel_Display, Funnel_Sans } from "next/font/google";
import { site } from "@/config/site";
import "./globals.css";

// next/font downloads the fonts at build time and serves them from our domain:
// no request to Google from the visitor's browser (see /cookies).
const funnelSans = Funnel_Sans({
  variable: "--font-funnel-sans",
  subsets: ["latin"],
});

const funnelDisplay = Funnel_Display({
  variable: "--font-funnel-display",
  subsets: ["latin"],
  weight: ["700"],
});

const description =
  "Automatizamos las tareas repetitivas de tu pyme y creamos software a medida. Precio cerrado y trato directo con el equipo que lo hace. Diagnóstico gratuito.";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Expancube · Automatización y software a medida para pymes",
    template: "%s · Expancube",
  },
  description,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "es_ES",
    siteName: site.name,
    title: "Quita a tu empresa el trabajo que no debería hacer nadie",
    description,
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="es"
      className={`${funnelSans.variable} ${funnelDisplay.variable} antialiased`}
    >
      <body className="flex min-h-dvh flex-col">
        {children}
        {/* Cookieless, aggregated visit counts (see /cookies and /privacidad). */}
        <Analytics />
      </body>
    </html>
  );
}
