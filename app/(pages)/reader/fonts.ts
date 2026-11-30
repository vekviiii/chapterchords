import { Lora, Playfair_Display } from "next/font/google";

export const bookFont = Lora({ subsets: ["latin"], display: "swap" });

// Heavy display serif for page numbers
export const pageNumberFont = Playfair_Display({
  subsets: ["latin"],
  weight: ["700"],
  display: "swap",
});
