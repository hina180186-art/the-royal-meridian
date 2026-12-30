import type { Metadata } from "next";
import { CateringClient } from "@/components/CateringClient";

export const metadata: Metadata = {
  title: "Royal Menus & Catering Configurator | The Royal Meridian",
  description:
    "Explore Silver Banquet, Gold Royal, and Imperial Signature Pakistani & Continental menus with live add-on stations and real-time PKR calculator.",
};

export default function CateringPage() {
  return <CateringClient />;
}
