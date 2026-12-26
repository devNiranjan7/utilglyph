import Link from "next/link";
import Image from "next/image";

export default function Footer() {
    return (
        <footer id="about" className="mt-16 border-t border-(--border)">
            <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-6 py-8 sm:flex-row">
                <div className="flex flex-col items-center gap-2 sm:items-start">
                    <Link href="/">
                        <Image
                            src="/logo.webp"
                            alt="UtilGlyph"
                            width={140}
                            height={42}
                            sizes="120px"
                            className="h-auto w-30 object-contain"
                        />
                    </Link>
                    <p className="text-xs text-(--dust-grey)/50">
                        Simple tools. Everyday solutions.
                    </p>
                </div>
                <div className="flex items-center gap-6 text-sm text-(--dust-grey)/60">
                    <Link
                        href="/"
                        className="transition-colors hover:text-(--raspberry)"
                    >
                        Home
                    </Link>
                    <Link
                        href="/#tools"
                        className="transition-colors hover:text-(--raspberry)"
                    >
                        Tools
                    </Link>
                    <Link
                        href="/#about"
                        className="transition-colors hover:text-(--raspberry)"
                    >
                        About
                    </Link>
                </div>
                <p className="text-xs text-(--dust-grey)/50">
                    © {new Date().getFullYear()} UtilGlyph. All rights reserved.
                </p>
            </div>
        </footer>
    );
}
