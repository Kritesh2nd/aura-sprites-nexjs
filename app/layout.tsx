import type { Metadata } from "next";
import "./globals.css";
import { AuthProvider } from "./(context)/AuthContext";
import { AuraProvider } from "./(context)/AuraContext";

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
        <main>
          <AuraProvider>
            <AuthProvider>{children}</AuthProvider>
          </AuraProvider>
        </main>
      </body>
    </html>
  );
}
