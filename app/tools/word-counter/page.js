"use client";

import { useEffect, useRef, useState } from "react";
import { Copy, RotateCcw, Check, FileText } from "lucide-react";
import Navbar from "@/components/Navbar.js";

export default function WordCounter() {
    const [text, setText] = useState("");
    const [copied, setCopied] = useState(false);
    const copyFeedbackTimeout = useRef(null);

    useEffect(
        () => () => {
            window.clearTimeout(copyFeedbackTimeout.current);
        },
        [],
    );

    const trimmedText = text.trim();
    const words = trimmedText ? (trimmedText.match(/\S+/gu)?.length ?? 0) : 0;
    const characters = text.length;
    const charactersWithoutSpaces = text.replace(/\s/gu, "").length;
    const sentences = trimmedText
        ? (trimmedText.match(/[^.!?]+[.!?]+(?:\s|$)|[^.!?]+$/gu)?.length ?? 0)
        : 0;
    const paragraphs = trimmedText
        ? trimmedText.split(/\n\s*\n/u).filter((paragraph) => paragraph.trim())
              .length
        : 0;
    const readingTime =
        words === 0
            ? "0 sec"
            : words < 200
              ? `${Math.max(1, Math.ceil((words / 200) * 60))} sec`
              : `${Math.ceil(words / 200)} min`;

    const handleCopy = async () => {
        if (!text) return;

        try {
            await navigator.clipboard.writeText(text);
            setCopied(true);
            window.clearTimeout(copyFeedbackTimeout.current);
            copyFeedbackTimeout.current = window.setTimeout(() => {
                setCopied(false);
                copyFeedbackTimeout.current = null;
            }, 1600);
        } catch {
            setCopied(false);
        }
    };

    const stats = [
        { label: "Words", value: words },
        { label: "Characters", value: characters },
        { label: "Without spaces", value: charactersWithoutSpaces },
        { label: "Sentences", value: sentences },
        { label: "Paragraphs", value: paragraphs },
        { label: "Reading time", value: readingTime },
    ];

    return (
        <main id="main-content" className="min-h-screen">
            <Navbar />
            <section className="mx-auto max-w-5xl px-6 py-12">
                <div className="mb-4 text-center">
                    <div className="inline-flex items-center gap-2 rounded-full border border-(--border) bg-(--surface) px-3 py-1.5 text-xs font-medium text-(--dust-grey)/75">
                        <FileText size={14} className="text-(--raspberry)" />
                        Your text, at a glance
                    </div>
                </div>
                <h1 className="text-center text-4xl font-bold md:text-5xl">
                    Word Counter
                </h1>
                <p className="mx-auto mt-3 mb-8 max-w-md text-center text-sm leading-6 text-(--dust-grey)/60 sm:text-base">
                    Get a quick picture of your writing. Track words,
                    characters, and reading time as you type.
                </p>
                <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_220px]">
                    <div className="overflow-hidden rounded-2xl border border-(--border) bg-(--surface) shadow-xl">
                        <div className="flex items-center justify-between border-b border-(--border) px-5 py-4">
                            <label htmlFor="text-input" className="font-medium">
                                Your text
                            </label>
                            <div className="flex items-center gap-2">
                                <button
                                    type="button"
                                    onClick={handleCopy}
                                    disabled={!text}
                                    className="flex h-9 items-center gap-2 rounded-lg border border-(--border) px-3 text-sm transition-colors hover:bg-(--surface-hover) disabled:cursor-not-allowed disabled:opacity-40"
                                    aria-label={
                                        copied ? "Text copied" : "Copy text"
                                    }
                                >
                                    {copied ? (
                                        <Check size={16} />
                                    ) : (
                                        <Copy size={16} />
                                    )}
                                    <span className="hidden sm:inline">
                                        {copied ? "Copied" : "Copy"}
                                    </span>
                                </button>
                                <button
                                    type="button"
                                    onClick={() => {
                                        window.clearTimeout(
                                            copyFeedbackTimeout.current,
                                        );
                                        copyFeedbackTimeout.current = null;
                                        setCopied(false);
                                        setText("");
                                    }}
                                    disabled={!text}
                                    className="flex h-9 items-center gap-2 rounded-lg border border-(--border) px-3 text-sm transition-colors hover:bg-(--surface-hover) disabled:cursor-not-allowed disabled:opacity-40"
                                    aria-label="Clear text"
                                >
                                    <RotateCcw size={16} />
                                    <span className="hidden sm:inline">
                                        Clear
                                    </span>
                                </button>
                            </div>
                        </div>
                        <textarea
                            id="text-input"
                            value={text}
                            onChange={(event) => setText(event.target.value)}
                            placeholder="Start typing or paste your text here..."
                            className="min-h-105 w-full resize-y bg-transparent px-5 py-5 text-base leading-7 outline-none placeholder:text-(--dust-grey)/50"
                        />
                    </div>
                    <aside
                        className="h-fit rounded-2xl border border-(--border) bg-(--surface) p-5 shadow-xl"
                        aria-label="Text statistics"
                        aria-live="polite"
                    >
                        <h2 className="mb-4 font-semibold">Text statistics</h2>
                        <dl className="divide-y divide-(--border)">
                            {stats.map((stat) => (
                                <div
                                    key={stat.label}
                                    className="flex items-center justify-between gap-4 py-3"
                                >
                                    <dt className="text-sm text-(--dust-grey)/75">
                                        {stat.label}
                                    </dt>
                                    <dd className="font-mono text-lg font-semibold text-white">
                                        {stat.value}
                                    </dd>
                                </div>
                            ))}
                        </dl>
                    </aside>
                </div>
            </section>
        </main>
    );
}
