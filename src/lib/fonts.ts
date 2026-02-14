import {
    Cormorant_Garamond as CormorantGaramond,
    Great_Vibes as GreatVibes,
} from "next/font/google";

export const fontGreatVibes = GreatVibes({
    weight: ["400"],
    subsets: ["latin"],
    display: "swap",
});

export const fontCormorantGaramond = CormorantGaramond({
    weight: ["300", "400", "500", "600", "700"],
    subsets: ["latin"],
    display: "swap",
});
