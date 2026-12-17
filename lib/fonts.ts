/** The site's two typefaces: one for headings and numbers, one for text. */
import { Bricolage_Grotesque, DM_Sans } from "next/font/google";

const display = Bricolage_Grotesque({ subsets: ["latin"], variable: "--font-display", display: "swap" });
const body = DM_Sans({ subsets: ["latin"], variable: "--font-body", display: "swap" });

export const fontClasses = `${display.variable} ${body.variable}`;
