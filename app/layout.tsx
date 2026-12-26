import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "@fontsource/anton/400.css";
import "@fontsource/instrument-serif/400.css";
import "@fontsource/instrument-serif/400-italic.css";
import "@fontsource-variable/dm-sans/index.css";
import "./globals.css";
import Providers from "@/components/Providers";

export const metadata: Metadata = {
  title: "BRASA — Fire in a Jar | Small-Batch Hot Sauce",
  description:
    "BRASA makes small-batch, slow-roasted hot sauce in Brooklyn. Three bold flavors, nine real ingredients, zero shortcuts. Meet the lineup, spin the jar in 3D and bring the heat home.",
  keywords: [
    "BRASA",
    "small batch hot sauce",
    "gourmet hot sauce",
    "smoked habanero",
    "charred chipotle",
    "miso chili crisp",
    "Brooklyn hot sauce",
    "artisan condiments",
  ],
  authors: [{ name: "BRASA" }],
  creator: "BRASA",
  category: "food & drink",
  openGraph: {
    title: "BRASA — Fire in a Jar",
    description:
      "Small-batch, slow-roasted hot sauce from Brooklyn. Nine real ingredients, zero apologies. Explore the lineup and spin the 3D jar.",
    type: "website",
    locale: "en_US",
    siteName: "BRASA",
  },
  twitter: {
    card: "summary_large_image",
    title: "BRASA — Fire in a Jar",
    description:
      "Small-batch, slow-roasted hot sauce from Brooklyn. Nine real ingredients, zero apologies.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#ff4d0a",
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en">
      <body className="bg-ink font-sans text-cream antialiased">
        <Providers>
          <a href="#main" className="skip-link">
            Skip to content
          </a>
          {children}
        </Providers>
      </body>
    </html>
  );
}
