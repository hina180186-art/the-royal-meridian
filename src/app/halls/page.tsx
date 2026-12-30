import type { Metadata } from "next";
import { HallsClient } from "@/components/HallsClient";

export const metadata: Metadata = {
  title: "Halls, Floorplans & Decor | The Royal Meridian Palace & Marquee",
  description:
    "Explore the Imperial Grand Hall (1,000 guests), Royal Courtyard Marquee (600 guests), and Mehndi & Nikah Lounge (250 guests) with our interactive decor theme switcher.",
};

export default function HallsPage() {
  return <HallsClient />;
}
