import type { Metadata } from "next";
import { BookingClient } from "@/components/BookingClient";

export const metadata: Metadata = {
  title: "Reserve Your Date & Book VIP Tour | The Royal Meridian",
  description:
    "Check Lunch or Dinner shift availability and reserve your Barat, Walima, or Mehndi at The Royal Meridian Palace & Marquee, Main GT Road, Opposite GC University, Gujranwala.",
};

export default function BookPage() {
  return <BookingClient />;
}
