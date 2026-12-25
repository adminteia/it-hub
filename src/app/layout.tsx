import type { Metadata } from "next";
import { Archivo, Instrument_Serif, Schibsted_Grotesk } from "next/font/google";
import "./globals.css";
import AppChrome from "@/components/AppChrome";
import { SITE_NAME, SITE_TAGLINE } from "@/lib/brand";
import { THEME_BOOTSTRAP_SCRIPT } from "@/lib/theme";

/* Schibsted Grotesk reads like a newspaper grotesk: friendly but not the
   default "app" look. Archivo at a wide stretch gives headings a poster feel,
   and Instrument Serif italic is kept for a word or two of emphasis. */
const body = Schibsted_Grotesk({
  variable: "--font-body",
  subsets: ["latin"],
});

const heading = Archivo({
  variable: "--font-heading",
  subsets: ["latin"],
  axes: ["wdth"],
});

const accent = Instrument_Serif({
  variable: "--font-accent",
  subsets: ["latin"],
  weight: "400",
  style: ["italic"],
});

export const metadata: Metadata = {
  title: {
    default: SITE_NAME,
    template: `%s | ${SITE_NAME}`,
  },
  description: SITE_TAGLINE,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-theme="dark"
      suppressHydrationWarning
      className={`${body.variable} ${heading.variable} ${accent.variable} h-full antialiased`}
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: THEME_BOOTSTRAP_SCRIPT,
          }}
        />
      </head>
      <body className="flex min-h-full flex-col bg-background text-foreground">
        <AppChrome>{children}</AppChrome>
      </body>
    </html>
  );
}
