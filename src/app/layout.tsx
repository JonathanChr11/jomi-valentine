import type { Metadata } from "next";
import "./globals.css";
import { fontCormorantGaramond, fontGreatVibes } from "@/lib/fonts";

export const metadata: Metadata = {
    title: "JoMi Valentine",
    description: "Happy Valentine From Jojo to Michelle ❤️",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en">
            <body
                className={`${fontGreatVibes.className} ${fontCormorantGaramond.className} antialiased`}
            >
                {children}
            </body>
        </html>
    );
}
