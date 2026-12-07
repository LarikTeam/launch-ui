import { DM_Sans, Instrument_Serif, IBM_Plex_Mono } from "next/font/google";

export const dmSans = DM_Sans({ subsets: ["latin"], variable: "--font-sans", display: "swap" });
export const instrumentSerif = Instrument_Serif({ subsets: ["latin"], weight: "400", style: ["normal", "italic"], variable: "--font-display", display: "swap" });
export const plexMono = IBM_Plex_Mono({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-mono", display: "swap" });
