import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
    variable: "--font-inter",
    subsets: ["latin"],
});

export const viewport = {
    width: "device-width",
    initialScale: 1,
    themeColor: "#230903",
};

export const metadata = {
    metadataBase: process.env.NEXT_PUBLIC_SITE_URL
        ? new URL(process.env.NEXT_PUBLIC_SITE_URL)
        : undefined,
    title: {
        default: "UtilGlyph - Simple Tools for Everyday Tasks",
        template: "%s | UtilGlyph",
    },
    description:
        "Explore free, simple and useful online tools for calculations, writing, passwords, and time.",
    applicationName: "UtilGlyph",
    keywords: [
        "online tools",
        "calculator",
        "word counter",
        "password generator",
        "digital clock",
    ],
    openGraph: {
        title: "UtilGlyph - Simple Tools for Everyday Tasks",
        description:
            "Free, simple online tools for everyday tasks.",
        siteName: "UtilGlyph",
        type: "website",
        locale: "en_US",
    },
    twitter: {
        card: "summary",
        title: "UtilGlyph - Simple Tools for Everyday Tasks",
        description: "Free, simple online tools for everyday tasks.",
    },
    robots: {
        index: true,
        follow: true,
    },
    verification: {
        google: "KsG4qnMPayUCoxEZyzfKSqTzpg6dgWFYF3LeV28RkkE",
    },
};

export default function RootLayout({ children }) {
    return (
        <html lang="en" className={`${inter.variable} h-full antialiased`}>
            <body className="min-h-full flex flex-col">{children}</body>
        </html>
    );
}
