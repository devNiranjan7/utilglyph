"use client";

import { Search, X } from "lucide-react";

export default function SearchBar({ search, setSearch }) {
    return (
        <div className="mx-auto mt-8 flex w-full max-w-2xl items-center gap-3 rounded-xl border border-(--border) bg-(--surface) px-4 py-3 transition-colors focus-within:ring-1 focus-within:ring-(--dust-grey)/25">
            <Search size={20} className="shrink-0 text-(--dust-grey)" />
            <label htmlFor="tool-search" className="sr-only">
                Search tools
            </label>
            <input
                id="tool-search"
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search for a tool..."
                className="w-full bg-transparent text-sm text-(--foreground) focus-visible:outline-none placeholder:text-white/40"
            />
            {search && (
                <button
                    onClick={() => setSearch("")}
                    aria-label="Clear search"
                    className="shrink-0 text-white/50 transition-colors hover:text-(--raspberry)"
                >
                    <X size={18} />
                </button>
            )}
        </div>
    );
}
