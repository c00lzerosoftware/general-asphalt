import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "General Asphalt | Denham Springs Asphalt Paving & Sealcoating",
  description: "37 years of quality asphalt paving in Denham Springs, LA. Family-owned asphalt contractor specializing in driveways, parking lots, sealcoating, and repairs. Free quotes.",
  keywords: "asphalt paving Denham Springs, driveway repair Louisiana, parking lot striping, sealcoating, asphalt contractor",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <Header />
        <main className="min-h-screen">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
