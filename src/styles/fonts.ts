import { DM_Sans, Inter, Michroma, Montserrat } from "next/font/google";

export const dmSans = DM_Sans({
    variable: "--font-dm-sans",
    subsets: ["latin"],
    weight: ["300", "400", "500", "600", "700"],
    display: "swap",
});

export const inter = Inter({
    variable: "--font-inter",
    subsets: ["latin"],
    display: "swap",
});

export const michroma = Michroma({
    variable: "--font-michroma",
    subsets: ["latin"],
    weight: ["400"],
    display: "swap",
});

export const montserrat = Montserrat({
    variable: "--font-montserrat",
    subsets: ["latin", "latin-ext"],
    weight: ["300", "400", "500", "600", "700"],
    display: "swap",
});

export const fontVariables = `${dmSans.variable} ${inter.variable} ${michroma.variable} ${montserrat.variable}`;
