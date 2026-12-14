import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Header from "@/components/Header";
import "./globals.css";
import NavBar from "@/components/NavBar";
import Footer from "@/components/Footer";
import { getGames } from "@/lib/games";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "MLGxGame - jeux, templates et équipement gaming",
  description:
    "Découvre des jeux en ligne, des templates web et une sélection d'équipement pour gamers.",
};

export default async function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const games = await getGames();

  return (
    <html lang="fr">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased pb-20 lg:pb-0 lg:pr-24`}>
        <Header games={games} />
        <NavBar />
        {children}
        <Footer />
      </body>
    </html>
  );
}