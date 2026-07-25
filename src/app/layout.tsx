import { Providers } from "@/components/providers";
import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

// One family at every size - the Apple/Klack approach. Inter's variable
// weight axis covers everything from 400 body to 800 display.
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const siteUrl = "https://nathanguianvarch.fr";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Nathan Guianvarc'h | Software Engineer",
    template: "%s | Nathan Guianvarc'h",
  },
  description:
    "Software engineer based in Brest, France. I build web and mobile products end to end, from the database schema to the last frame of an animation.",
  keywords: [
    "Nathan Guianvarc'h",
    "software engineer",
    "web developer",
    "React",
    "Next.js",
    "TypeScript",
    "Brest",
    "portfolio",
  ],
  authors: [{ name: "Nathan Guianvarc'h", url: siteUrl }],
  creator: "Nathan Guianvarc'h",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: "Nathan Guianvarc'h",
    title: "Nathan Guianvarc'h | Software Engineer",
    description:
      "Software engineer based in Brest, France. I build web and mobile products end to end.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Nathan Guianvarc'h | Software Engineer",
    description:
      "Software engineer based in Brest, France. I build web and mobile products end to end.",
  },
  alternates: { canonical: siteUrl },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fdf3e7" },
    { media: "(prefers-color-scheme: dark)", color: "#0a0a0a" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} h-full antialiased`}
    >
      <body className="grain flex min-h-full flex-col">
        {/* Entry animations render their first frame server-side, so without
            JS the page would ship invisible. Reveal everything instead. */}
        <noscript>
          <style>{`[style*="opacity:0"],[style*="opacity: 0"]{opacity:1!important;transform:none!important}`}</style>
        </noscript>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
