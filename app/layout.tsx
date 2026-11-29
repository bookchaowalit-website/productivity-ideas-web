import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";
import { socialCard } from "../lib/social-card";

// The font variable sits on <html>: the App shell tokens live on :root and read it from there.
const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });

const SOCIAL_CARD = socialCard("https://ideas.bookchaowalit.com");

export const metadata: Metadata = {
  title: "Ideas | Bookchaowalit",
  description: "A private-by-default instrument for moving loose thoughts one next step forward.",
  keywords: ["ideas", "portfolio"],
  authors: [{ name: "Bookchaowalit", url: "https://bookchaowalit.com" }],
  creator: "Bookchaowalit",
  metadataBase: new URL("https://ideas.bookchaowalit.com"),
  openGraph: { type: "website", url: "/", title: "Ideas | Bookchaowalit", description: "A private-by-default instrument for moving loose thoughts one next step forward.", siteName: "Bookchaowalit", ...SOCIAL_CARD.openGraph },
  twitter: SOCIAL_CARD.twitter,
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={geistSans.variable}>
      <body>
        {children}
      </body>
    </html>
  );
}
