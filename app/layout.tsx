import type { Metadata } from "next";
import { Exo_2 } from "next/font/google";
import "./globals.css";
import Image from "next/image";
import Contact from "./contact/Contact";

const exo = Exo_2({
  variable: "--font-exo-2",
  subsets: ["latin"],
  weight: ["400", "700"],
});

export const metadata: Metadata = {
  title: "Alien Universe",
  description: "Beyond, Story, Alien, Universe",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="da" className={`${exo.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col relative">
        <Image
          src="/images/alien_bg_red.jpg"
          fill
          className="object-cover -z-10"
          alt="Background Image"
        />
        {children}
        <Contact></Contact>
      </body>
    </html>
  );
}
