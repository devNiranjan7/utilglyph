"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Copy, KeyRound, RefreshCw } from "lucide-react";
import Navbar from "@/components/Navbar";

const characterGroups = {
    uppercase: "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
    lowercase: "abcdefghijklmnopqrstuvwxyz",
    numbers: "0123456789",
    special: "!@#$%^&*()_+-=[]{};:,.?",
};

function secureRandomIndex(max) {
    const limit = Math.floor(0x100000000 / max) * max;
    const values = new Uint32Array(1);

    do {
        window.crypto.getRandomValues(values);
    } while (values[0] >= limit);

    return values[0] % max;
}

function generatePassword(length, options) {
    const selectedGroups = Object.entries(options)
        .filter(([, enabled]) => enabled)
        .map(([name]) => characterGroups[name]);

    if (!selectedGroups.length) return "";

    const allCharacters = selectedGroups.join("");
    const password = selectedGroups.map(
        (characters) => characters[secureRandomIndex(characters.length)],
    );

    for (let i = password.length; i < length; i += 1) {
        password.push(allCharacters[secureRandomIndex(allCharacters.length)]);
    }

    for (let i = password.length - 1; i > 0; i -= 1) {
        const j = secureRandomIndex(i + 1);
        [password[i], password[j]] = [password[j], password[i]];
    }

    return password.join("");
}

export default function PasswordGenerator() {
    const [length, setLength] = useState(16);
    const [options, setOptions] = useState({
        uppercase: true,
        lowercase: true,
        numbers: true,
        special: true,
    });
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [copied, setCopied] = useState(false);
    const copyFeedbackTimeout = useRef(null);

    useEffect(
        () => () => {
            window.clearTimeout(copyFeedbackTimeout.current);
        },
        [],
    );

    const handleGenerate = (event) => {
        event.preventDefault();
        setCopied(false);

        if (!Object.values(options).some(Boolean)) {
            setError("Select at least one character type.");
            setPassword("");
            return;
        }

        setError("");
        setPassword(generatePassword(length, options));
    };

    const handleCopy = async () => {
        if (!password) return;

        try {
            await navigator.clipboard.writeText(password);
            setCopied(true);
            window.clearTimeout(copyFeedbackTimeout.current);
            copyFeedbackTimeout.current = window.setTimeout(() => {
                setCopied(false);
                copyFeedbackTimeout.current = null;
            }, 1600);
        } catch {
            setError("Could not copy the password.");
        }
    };

    return (
        <main id="main-content" className="min-h-screen">
            <Navbar />
            <section className="mx-auto max-w-2xl px-6 py-12">
                <div className="mb-4 text-center">
                    <div className="inline-flex items-center gap-2 rounded-full border border-(--border) bg-(--surface) px-3 py-1.5 text-xs font-medium text-(--dust-grey)/75">
                        <KeyRound size={14} className="text-(--raspberry)" />
                        Secure passwords, made simple
                    </div>
                </div>
                <h1 className="text-center text-4xl font-bold md:text-5xl">
                    Password Generator
                </h1>
                <p className="mx-auto mt-3 mb-8 max-w-md text-center text-sm leading-6 text-(--dust-grey)/60 sm:text-base">
                    Create a strong password tailored to your preferred length
                    and character types.
                </p>
                <div className="rounded-2xl border border-(--border) bg-(--surface) p-6 shadow-xl">
                    <div className="mb-6 flex items-center gap-3 rounded-xl border border-(--border) bg-black/20 p-3">
                        <output
                            aria-live="polite"
                            className="min-h-7 min-w-0 flex-1 break-all font-mono text-lg"
                        >
                            {password || "Your password will appear here"}
                        </output>
                        <button
                            type="button"
                            onClick={handleCopy}
                            disabled={!password}
                            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-(--raspberry) text-white transition-opacity disabled:cursor-not-allowed disabled:opacity-40"
                            aria-label={
                                copied ? "Password copied" : "Copy password"
                            }
                        >
                            {copied ? <Check size={19} /> : <Copy size={19} />}
                        </button>
                    </div>
                    <form onSubmit={handleGenerate} className="space-y-6">
                        <div>
                            <div className="mb-3 flex items-center justify-between">
                                <label htmlFor="length" className="font-medium">
                                    Password length
                                </label>
                                <span className="rounded-md bg-black/20 px-3 py-1 font-mono text-sm">
                                    {length}
                                </span>
                            </div>
                            <input
                                type="range"
                                name="length"
                                id="length"
                                min={8}
                                max={64}
                                value={length}
                                onChange={(event) =>
                                    setLength(Number(event.target.value))
                                }
                                className="w-full accent-(--raspberry)"
                            />
                        </div>
                        <fieldset>
                            <legend className="mb-3 font-medium">
                                Characters
                            </legend>
                            <div className="grid gap-3 sm:grid-cols-2">
                                {[
                                    ["uppercase", "Uppercase letters"],
                                    ["lowercase", "Lowercase letters"],
                                    ["numbers", "Numbers"],
                                    ["special", "Special characters"],
                                ].map(([name, label]) => (
                                    <label
                                        key={name}
                                        htmlFor={name}
                                        className="flex cursor-pointer items-center justify-between rounded-lg border border-(--border) px-4 py-3 transition-colors hover:bg-(--surface-hover)"
                                    >
                                        <span>{label}</span>
                                        <input
                                            type="checkbox"
                                            name={name}
                                            id={name}
                                            checked={options[name]}
                                            onChange={(event) =>
                                                setOptions((current) => ({
                                                    ...current,
                                                    [name]: event.target
                                                        .checked,
                                                }))
                                            }
                                            className="h-4 w-4 accent-(--raspberry)"
                                        />
                                    </label>
                                ))}
                            </div>
                        </fieldset>
                        {error && (
                            <p role="alert" className="text-sm text-red-300">
                                {error}
                            </p>
                        )}
                        <button
                            type="submit"
                            className="flex w-full items-center justify-center gap-2 rounded-lg bg-(--raspberry) px-5 py-3 font-semibold text-white transition-opacity hover:opacity-90"
                        >
                            <RefreshCw size={18} />
                            Generate password
                        </button>
                    </form>
                </div>
            </section>
        </main>
    );
}
