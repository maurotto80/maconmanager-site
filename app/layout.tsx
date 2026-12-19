import { commercial } from "@/config/site";
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.maconmanager.com"),

  title: {
    default: "MaconManager | Software per tornei e campionati",
    template: "%s | MaconManager",
  },

  description:
    "MaconManager è la piattaforma per organizzare e gestire tornei, squadre, gironi, calendari, risultati e classifiche da un unico ambiente.",

  keywords: [
    "gestione tornei",
    "software tornei",
    "organizzazione tornei",
    "gestione squadre",
    "calendario tornei",
    "classifiche tornei",
    "MaconManager",
  ],

  alternates: {
    canonical: "/",
  },

  openGraph: {
    title: "MaconManager | Software per tornei e campionati",
    description:
      "Gestisci squadre, gironi, calendari, risultati e classifiche con MaconManager.",
    url: "https://www.maconmanager.com",
    siteName: "MaconManager",
    locale: "it_IT",
    type: "website",
  },

  robots: {
    index: true,
    follow: true,
  },

  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="it"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        {children}
        <a className="mm-whatsapp" href={commercial.whatsapp} aria-label="Contattaci su WhatsApp">WhatsApp ↗</a>
      </body>
    </html>
  );
}