import { Onest, IBM_Plex_Mono } from "next/font/google";

export const onest = Onest({ subsets: ["latin"], variable: "--font-sans", display: "swap" });
export const plexMono = IBM_Plex_Mono({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-mono", display: "swap" });
