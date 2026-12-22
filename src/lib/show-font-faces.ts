import { Archivo_Black, Arimo, Barlow, Caladea, Carlito, Cousine, Fira_Sans, Open_Sans, PT_Sans, Source_Serif_4, Tinos, Uncial_Antiqua } from "next/font/google";

// Free lookalikes of the show plate fonts (lib/show-fonts), served from our
// own site. preload: false, so a font is only downloaded when a customer picks it.
const arimo = Arimo({ subsets: ["latin"], preload: false, display: "swap", variable: "--font-sf-arimo", weight: ["700"] });
const archivo = Archivo_Black({ subsets: ["latin"], preload: false, display: "swap", variable: "--font-sf-archivo", weight: ["400"] });
const barlow = Barlow({ subsets: ["latin"], preload: false, display: "swap", variable: "--font-sf-barlow", weight: ["600"] });
const carlito = Carlito({ subsets: ["latin"], preload: false, display: "swap", variable: "--font-sf-carlito", weight: ["700"] });
const caladea = Caladea({ subsets: ["latin"], preload: false, display: "swap", variable: "--font-sf-caladea", weight: ["700"] });
const tinos = Tinos({ subsets: ["latin"], preload: false, display: "swap", variable: "--font-sf-tinos", weight: ["700"] });
const fira = Fira_Sans({ subsets: ["latin"], preload: false, display: "swap", variable: "--font-sf-fira", weight: ["700"] });
const openSans = Open_Sans({ subsets: ["latin"], preload: false, display: "swap", variable: "--font-sf-opensans", weight: ["700"] });
const ptSans = PT_Sans({ subsets: ["latin"], preload: false, display: "swap", variable: "--font-sf-ptsans", weight: ["700"] });
const cousine = Cousine({ subsets: ["latin"], preload: false, display: "swap", variable: "--font-sf-cousine", weight: ["400"] });
const serif = Source_Serif_4({ subsets: ["latin"], preload: false, display: "swap", variable: "--font-sf-serif", weight: ["700"] });
const uncial = Uncial_Antiqua({ subsets: ["latin"], preload: false, display: "swap", variable: "--font-sf-uncial", weight: ["400"] });

export const showFontVariables = [arimo, archivo, barlow, carlito, caladea, tinos, fira, openSans, ptSans, cousine, serif, uncial].map((x) => x.variable).join(" ");
