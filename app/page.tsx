import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Welcome from "@/components/Welcome";
import Programs from "@/components/Programs";
import Adventures from "@/components/Adventures";
import DayTimeline from "@/components/DayTimeline";
import Philosophy from "@/components/Philosophy";
import Gallery from "@/components/Gallery";
import Testimonials from "@/components/Testimonials";
import Admissions from "@/components/Admissions";
import FAQ from "@/components/FAQ";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import { websiteStructuredData } from "@/lib/seo/structuredData";

export const metadata: Metadata = {
  title: "Kaylan Preschool | Where Little Dreams Begin — Electronic City, Bangalore",
  description:
    "Kaylan Preschool in Electronic City, Bangalore blends Montessori-inspired learning with the Kreedo curriculum in a magical, storybook world of play, discovery, creativity and love. Admissions open 2026-27.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Kaylan Preschool | Where Little Dreams Begin — Electronic City, Bangalore",
    description:
      "A magical storybook world of play-based early learning, Montessori sensorial exploration, and caring educators in Bangalore.",
    siteName: "Kaylan Preschool & Daycare",
    type: "website",
    locale: "en_IN",
    url: "/",
  },
};

export default function Home() {
  return (
    <main id="main-content">
      <script
        type="application/ld+json"
        // eslint-disable-next-line react/no-danger
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteStructuredData()) }}
      />
      <Navbar />
      <Hero />
      <Welcome />
      <Programs />
      <Adventures />
      <DayTimeline />
      <Philosophy />
      <Gallery />
      <Testimonials />
      <Admissions />
      <FAQ />
      <Contact />
      <Footer />
    </main>
  );
}

