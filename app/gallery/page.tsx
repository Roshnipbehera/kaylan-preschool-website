import type { Metadata } from "next";
import { Instagram, ExternalLink, Sparkles } from "lucide-react";
import { listAlbums } from "@/lib/api/gallery";
import { GalleryClient } from "@/components/gallery/GalleryClient";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Photo Gallery | Kaylan Preschool",
  description:
    "Authentic photos and moments of classroom life, Montessori sensorial exploration, arts & craft, and festival celebrations at Kaylan Preschool Bangalore.",
  alternates: {
    canonical: "/gallery",
  },
  openGraph: {
    title: "Photo Gallery | Kaylan Preschool",
    description:
      "Authentic photos and moments of classroom life, Montessori sensorial exploration, arts & craft, and festival celebrations at Kaylan Preschool Bangalore.",
    siteName: "Kaylan Preschool & Daycare",
    url: "/gallery",
  },
};

export const dynamic = "force-dynamic";

export default async function GalleryPage() {
  const albums = await listAlbums();
  const totalPhotos = albums.reduce((acc, a) => acc + (a.items?.length || 0), 0);

  return (
    <>
      <Navbar />
      <main id="main-content" className="min-h-screen bg-gradient-to-b from-[#EAF8FF] via-white to-[#F0FAFF] py-16">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <div className="flex flex-wrap items-center justify-center gap-3 mb-5">
              <span className="inline-flex items-center gap-1.5 bg-candy/10 text-candy border border-candy/20 px-4 py-1.5 rounded-full text-xs font-heading font-bold shadow-sm">
                <Sparkles size={14} />
                <span>Electronic City Campus · {totalPhotos} Photos</span>
              </span>

              <a
                href="https://www.instagram.com/kaylanpreschoolanddaycare?stkn=MXR5ZXJmc2c4Z202dw=="
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-gradient-to-r from-pink-500/10 to-amber-500/10 border border-pink-300 text-[#d62976] hover:bg-pink-100/50 px-4 py-1.5 rounded-full text-xs font-heading font-bold shadow-sm transition-all hover:scale-105"
              >
                <Instagram size={14} />
                <span>@kaylanpreschoolanddaycare</span>
                <ExternalLink size={12} className="opacity-80" />
              </a>
            </div>

            <h1 className="font-display text-4xl sm:text-5xl font-bold mb-3 text-[#3a2e4d]">
              Gallery of Moments 📸
            </h1>
            <p className="text-[#5b4b6b] text-sm sm:text-base leading-relaxed">
              Authentic high-resolution snapshots of discovery, circle times, Montessori sensorial lab sessions, and joyful celebrations directly from our Electronic City campus.
            </p>
          </div>
          <GalleryClient albums={albums} />
        </div>
      </main>
      <Footer />
    </>
  );
}
