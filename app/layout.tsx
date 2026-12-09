import type { Metadata } from "next";
import { Outfit, Fredoka, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import CursorSparkle from "@/components/CursorSparkle";
import FloatingButtons from "@/components/FloatingButtons";
import { Providers } from "./providers";
import { preschoolStructuredData } from "@/lib/seo/structuredData";
import { SITE_URL } from "@/lib/seo/siteUrl";

const outfit = Outfit({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-outfit",
  display: "swap",
});

const fredoka = Fredoka({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-fredoka",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  applicationName: "Kaylan Preschool & Daycare",
  verification: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
    ? { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION }
    : undefined,
  title: {
    default: "Kaylan Preschool | Where Little Dreams Begin — Electronic City, Bangalore",
    template: "%s | Kaylan Preschool",
  },
  description:
    "Kaylan Preschool in Electronic City, Bangalore blends Montessori-inspired learning with the Kreedo curriculum in a magical, storybook world of play, discovery, creativity and love. Admissions open 2026-27.",
  keywords: [
    "preschool Bangalore",
    "Montessori preschool Bangalore",
    "Kreedo curriculum Bangalore",
    "daycare Electronic City",
    "best preschool Electronic City",
    "playgroup Nursery Kindergarten Bangalore",
  ],
  openGraph: {
    title: "Kaylan Preschool | Where Little Dreams Begin",
    description: "A magical storybook world of play-based early learning in Bangalore.",
    siteName: "Kaylan Preschool & Daycare",
    type: "website",
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: "Kaylan Preschool | Where Little Dreams Begin",
    description: "A magical storybook world of play-based early learning in Bangalore.",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${outfit.variable} ${fredoka.variable} ${plusJakarta.variable} font-body bg-white text-[#3a2e4d]`}>
        <script
          type="application/ld+json"
          // eslint-disable-next-line react/no-danger
          dangerouslySetInnerHTML={{ __html: JSON.stringify(preschoolStructuredData()) }}
        />
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <Providers>
          <CursorSparkle />
          {children}
          <FloatingButtons />
        </Providers>
      </body>
    </html>
  );
}
