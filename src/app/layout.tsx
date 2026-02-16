import type { Metadata } from "next";
import { Inter, Cormorant_Garamond } from "next/font/google";
import "../styles/globals.css";

const sans = Inter({
    subsets: ["latin"],
    variable: "--font-sans",
});

const serif = Cormorant_Garamond({
    weight: ["400", "700"],
    subsets: ["latin"],
    variable: "--font-serif",
});

export const metadata: Metadata = {
    title: "PT. LUGALBLUE CELARE ARTEM | Hidden Mastery",
    description: "B2B High-Ticket Solutions with Midnight Authority.",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en">
            <body className={`${sans.variable} ${serif.variable} font-sans`}>
                {children}
            </body>
        </html>
    );
}
