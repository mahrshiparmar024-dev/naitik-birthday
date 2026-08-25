import type { Metadata } from "next";
import "./globals.css";
import { AudioProvider } from "@/components/AudioContext";
import { GrainOverlay } from "@/components/GrainOverlay";

export const metadata: Metadata = {
  title: "For Naitik — 25.08.2026 | A Digital Time Capsule",
  description: "Four years of friendship preserved as a digital time capsule.",
  openGraph: {
    title: "For Naitik — 25.08.2026",
    description: "Four years of friendship preserved as a digital time capsule.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <body className="bg-[#0A0A0A] text-[#F2F0EB] antialiased selection:bg-[#C99A5B]/30 selection:text-white">
        <AudioProvider>
          <GrainOverlay />
          {children}
        </AudioProvider>
      </body>
    </html>
  );
}
