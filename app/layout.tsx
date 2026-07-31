import type { Metadata, Viewport } from "next";
import { Fraunces, Inter } from "next/font/google";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-fraunces",
  axes: ["opsz"],
});

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Dosa Spot · Menu",
  description:
    "A luxury digital menu for Dosa Spot — authentic South Indian tiffin in Jersey City. Two premium experiences: a side-swipe menu and a single-page menu.",
  metadataBase: new URL("https://dosaspot.example"),
  openGraph: {
    title: "Dosa Spot · Menu",
    description: "Authentic South Indian tiffin, crafted fresh.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#0C0906",
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${fraunces.variable} ${inter.variable}`}>
      <body>{children}</body>
    </html>
  );
}
