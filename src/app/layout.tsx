import type { Metadata, Viewport } from "next";
import { fontVars } from "@/lib/fonts";
import { site } from "@/content/site";
import SmoothScroll from "@/components/providers/SmoothScroll";
import TopBar from "@/components/ui/TopBar";
import "./globals.css";

const title = "Aditya Nandan — Full-Stack Software Engineer";
const description =
  "Aditya Nandan is a full-stack software engineer in Noida, India, building ERP systems, B2B catalogues and web platforms with React, TypeScript, Supabase and Cloudflare Workers. Founder of Aditeraction.";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: title, template: "%s | Aditya Nandan" },
  description,
  alternates: { canonical: "/" },
  openGraph: {
    type: "profile",
    firstName: "Aditya",
    lastName: "Nandan",
    url: "/",
    siteName: "Aditya Nandan",
    title,
    description,
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Aditya Nandan — Sketch to System",
      },
    ],
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/og-image.jpg"],
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon.svg", type: "image/svg+xml" },
    ],
    apple: "/apple-touch-icon.png",
  },
  manifest: "/site.webmanifest",
  robots: { index: true, follow: true },
  authors: [{ name: "Aditya Nandan", url: site.url }],
};

export const viewport: Viewport = {
  themeColor: "#0B0B0C",
  colorScheme: "dark light",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={fontVars}>
      <body>
        <SmoothScroll>
          <TopBar />
          {children}
        </SmoothScroll>
        <div className="grain" aria-hidden />
      </body>
    </html>
  );
}
