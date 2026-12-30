import type { Metadata } from "next";
import { GalleryClient } from "@/components/GalleryClient";

export const metadata: Metadata = {
  title: "Editorial Gallery & Real Weddings | The Royal Meridian",
  description:
    "Browse real Barat, Walima, Mehndi, Floral Stage, and Royal Culinary photography from The Royal Meridian Palace & Marquee, Gujranwala.",
};

export default function GalleryPage() {
  return <GalleryClient />;
}
