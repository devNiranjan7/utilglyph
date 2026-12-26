"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Menu, X } from "lucide-react";

const navLinks = [
    { name: "Home", href: "/" },
    { name: "All Tools", href: "/#tools" },
    { name: "About", href: "/#about" },
];

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <>
            <a href="#main-content" className="skip-link">
                Skip to main content
            </a>
            <header className="sticky top-0 z-50 border-b border-(--border) bg-[#230903]/95 backdrop-blur-md">
            <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
                <Link href="/" className="flex items-center">
                    <Image
                        src="/logo.webp"
                        alt="UtilGlyph"
                        width={170}
                        height={50}
                        preload
                        sizes="144px"
                        className="h-auto w-36.25 object-contain"
                    />
                </Link>
                <div className="hidden items-center gap-8 md:flex">
                    {navLinks.map((link) => (
                        <Link
                            key={link.name}
                            href={link.href}
                            className="text-sm text-(--dust-grey) transition-colors hover:text-(--raspberry)"
                        >
                            {link.name}
                        </Link>
                    ))}
                </div>
                <button
                    onClick={() => setIsOpen(!isOpen)}
                    className="rounded-lg p-2 text-(--foreground) transition-colors hover:bg-white/10 md:hidden"
                    aria-label={isOpen ? "Close menu" : "Open menu"}
                    aria-expanded={isOpen}
                    aria-controls="mobile-navigation"
                >
                    {isOpen ? <X size={22} /> : <Menu size={22} />}
                </button>
            </nav>
            {isOpen && (
                <div id="mobile-navigation" className="border-t border-(--border) px-6 py-4 md:hidden">
                    <div className="mx-auto flex max-w-7xl flex-col gap-4">
                        {navLinks.map((link) => (
                            <Link
                                key={link.name}
                                href={link.href}
                                onClick={() => setIsOpen(false)}
                                className="text-sm text-(--dust-grey) transition-colors hover:text-(--raspberry)"
                            >
                                {link.name}
                            </Link>
                        ))}
                    </div>
                </div>
            )}
            </header>
        </>
    );
}
