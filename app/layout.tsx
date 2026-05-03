import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export const metadata: Metadata = {
  title: "AURA Spirits — Crafted Beyond Ordinary",
  description:
    "Premium spirits distilled from the world's finest ingredients. AURA Vodka, Whiski & Soju — crafted beyond ordinary since 1987.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        <main className="global-container">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
