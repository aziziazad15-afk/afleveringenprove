import type { Metadata } from "next";
import { Exo_2 } from "next/font/google"; /* Henter en funktion fra Next.js, der henter Google-fonten som jeg skulle bruge */
import "./globals.css";
import Image from "next/image";
import Contact from "./contact/Contact";/* Henter Next.js's indbyggede, optimerede billede-komponent, og jeres egen Contact-komponent. */

/* Kører font-funktionen med nogle indstillinger: variable giver den et navn du kan bruge i CSS, subsets: ["latin"] betyder "kun hent de bogstaver/tegn vi rent faktisk har brug for" (mindre data at downloade), weight er hvilke fedheder (normal/fed) der skal hentes. */
const exo = Exo_2({
  variable: "--font-exo-2",
  subsets: ["latin"],
  weight: ["400", "700"],
});

/* Next.js's indbyggede måde at sætte browser-fane-titlen og en søgemaskine-beskrivelse på — i stedet for selv at skrive <title>-tags i HTML. */
export const metadata: Metadata = {
  title: "Alien Universe",
  description: "Beyond, Story, Alien, Universe",
};

const Layout = ({ children }: LayoutProps<"/">) => {
  {/* className sætter font-variablen og et par Tailwind-klasser på hele siden. */}
  return (
    <html lang="da" className={`${exo.variable} h-full antialiased`}> 
      {/* relative er vigtig her — den gør at <Image> nedenfor (som bruger fill) ved præcis hvor den skal fylde ud til. */}
      {/* fill betyder "fyld hele forælderen ud" (i stedet for en fast bredde/højde). -z-10 lægger den bagerst, så alt andet vises ovenpå. alt er tekst til skærmlæsere. */}
      <body className="min-h-full flex flex-col relative">
        <Image
          src="/images/alien_bg_red.jpg"
          fill
          className="object-cover -z-10"
          alt="Background Image"
        />
        {children} {/* Her indsættes selve siden — forsiden, login-siden, osv., alt efter hvilken URL man er på. */}
        <Contact></Contact>
      </body>
    </html>
  );
};

export default Layout;
