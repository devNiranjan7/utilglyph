"use client";

import { useEffect, useState } from "react";
import { Download, QrCode, RotateCcw } from "lucide-react";
import Image from "next/image";
import QRCode from "qrcode";
import Navbar from "@/components/Navbar.js";

const MAX_INPUT_LENGTH = 7089;

function getGenerationErrorMessage(error) {
    if (error instanceof Error) {
        if (error.message.includes("amount of data is too big")) {
            return "This content is too long for a QR code with the selected error-correction level. Shorten it or choose a lower level.";
        }

        return `Could not generate QR code: ${error.message}`;
    }

    return "Could not generate QR code.";
}

export default function QRCodeGenerator() {
    const [content, setContent] = useState("");
    const [size, setSize] = useState(256);
    const [errorCorrection, setErrorCorrection] = useState("M");
    const [qrCode, setQrCode] = useState(null);
    const [generationError, setGenerationError] = useState(null);

    useEffect(() => {
        let isCurrent = true;
        const value = content.trim();

        if (value) {
            QRCode.toDataURL(value, {
                errorCorrectionLevel: errorCorrection,
                margin: 2,
                width: size,
                color: {
                    dark: "#230903",
                    light: "#ffffff",
                },
            }).then(
                (dataUrl) => {
                    if (!isCurrent) return;
                    setQrCode({
                        dataUrl,
                        value,
                        size,
                        errorCorrection,
                    });
                },
                (generationError) => {
                    if (!isCurrent) return;
                    setGenerationError({
                        value,
                        size,
                        errorCorrection,
                        message:
                            getGenerationErrorMessage(generationError),
                    });
                },
            );
        }

        return () => {
            isCurrent = false;
        };
    }, [content, errorCorrection, size]);

    const value = content.trim();
    const currentQrCode =
        qrCode?.value === value &&
        qrCode?.size === size &&
        qrCode?.errorCorrection === errorCorrection
            ? qrCode
            : null;
    const error =
        generationError?.value === value &&
        generationError?.size === size &&
        generationError?.errorCorrection === errorCorrection
            ? generationError.message
            : "";
    const isGenerating = Boolean(value && !currentQrCode && !error);

    const handleDownload = () => {
        if (!currentQrCode) return;

        const link = document.createElement("a");
        link.href = currentQrCode.dataUrl;
        link.download = "utilglyph-qr-code.png";
        link.click();
    };

    const handleClear = () => {
        setContent("");
    };

    return (
        <main id="main-content" className="min-h-screen">
            <Navbar />
            <section className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-16">
                <div className="mb-8 text-center sm:mb-10">
                    <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-(--border) bg-(--surface) px-3 py-1.5 text-xs font-medium text-(--dust-grey)/75">
                        <QrCode size={14} className="text-(--raspberry)" />
                        Links and text, ready to scan
                    </div>
                    <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
                        QR Code Generator
                    </h1>
                    <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-(--dust-grey)/60 sm:text-base">
                        Turn a link or any text into a QR code you can download
                        and share.
                    </p>
                </div>
                <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_320px]">
                    <div className="overflow-hidden rounded-3xl border border-(--border) bg-(--surface) shadow-[0_24px_80px_rgba(0,0,0,0.28)]">
                        <div className="border-b border-(--border) px-5 py-4 sm:px-6">
                            <label
                                htmlFor="qr-content"
                                className="font-semibold"
                            >
                                Text or URL
                            </label>
                            <p className="mt-1 text-sm text-(--dust-grey)/55">
                                Your QR code updates as you type.
                            </p>
                        </div>
                        <div className="space-y-6 p-5 sm:p-6">
                            <textarea
                                id="qr-content"
                                maxLength={MAX_INPUT_LENGTH}
                                value={content}
                                onChange={(event) => {
                                    setGenerationError(null);
                                    setContent(event.target.value);
                                }}
                                placeholder="https://example.com"
                                rows={5}
                                aria-describedby="qr-content-hint"
                                className="w-full resize-y rounded-xl border border-(--border) bg-black/20 px-4 py-3 text-sm leading-6 text-white outline-none placeholder:text-(--dust-grey)/40 focus:border-(--raspberry)"
                            />
                            <p
                                id="qr-content-hint"
                                className="-mt-4 text-xs text-(--dust-grey)/50"
                            >
                                Maximum {MAX_INPUT_LENGTH.toLocaleString()}{" "}
                                characters. The selected correction level may
                                support less.{" "}
                                {content.length.toLocaleString()} /{" "}
                                {MAX_INPUT_LENGTH.toLocaleString()}
                            </p>
                            <div className="grid gap-5 sm:grid-cols-2">
                                <div>
                                    <label
                                        htmlFor="qr-size"
                                        className="mb-2 block text-sm font-medium"
                                    >
                                        Image size
                                    </label>
                                    <select
                                        id="qr-size"
                                        value={size}
                                        onChange={(event) => {
                                            setGenerationError(null);
                                            setSize(Number(event.target.value));
                                        }}
                                        className="w-full rounded-lg border border-(--border) bg-black/20 px-3 py-2.5 text-sm text-white outline-none focus:border-(--raspberry)"
                                    >
                                        {[192, 256, 320, 384, 512].map(
                                            (option) => (
                                                <option
                                                    key={option}
                                                    value={option}
                                                    className="bg-(--surface)"
                                                >
                                                    {option} × {option} px
                                                </option>
                                            ),
                                        )}
                                    </select>
                                </div>
                                <div>
                                    <label
                                        htmlFor="qr-correction"
                                        className="mb-2 block text-sm font-medium"
                                    >
                                        Error correction
                                    </label>
                                    <select
                                        id="qr-correction"
                                        value={errorCorrection}
                                        onChange={(event) => {
                                            setGenerationError(null);
                                            setErrorCorrection(
                                                event.target.value,
                                            );
                                        }}
                                        className="w-full rounded-lg border border-(--border) bg-black/20 px-3 py-2.5 text-sm text-white outline-none focus:border-(--raspberry)"
                                    >
                                        <option
                                            value="L"
                                            className="bg-(--surface)"
                                        >
                                            Low
                                        </option>
                                        <option
                                            value="M"
                                            className="bg-(--surface)"
                                        >
                                            Medium
                                        </option>
                                        <option
                                            value="Q"
                                            className="bg-(--surface)"
                                        >
                                            High
                                        </option>
                                        <option
                                            value="H"
                                            className="bg-(--surface)"
                                        >
                                            Highest
                                        </option>
                                    </select>
                                </div>
                            </div>
                            {error && (
                                <p
                                    role="alert"
                                    className="text-sm text-red-300"
                                >
                                    {error}
                                </p>
                            )}
                            <div className="flex flex-col gap-3 sm:flex-row">
                                <button
                                    type="button"
                                    onClick={handleDownload}
                                    disabled={!currentQrCode}
                                    className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-(--raspberry) px-5 py-3 font-semibold text-white transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-40"
                                >
                                    <Download size={18} />
                                    Download PNG
                                </button>
                                <button
                                    type="button"
                                    onClick={handleClear}
                                    disabled={!content}
                                    className="flex items-center justify-center gap-2 rounded-xl border border-(--border) px-5 py-3 text-sm font-medium transition-colors hover:bg-(--surface-hover) disabled:cursor-not-allowed disabled:opacity-40"
                                >
                                    <RotateCcw size={16} />
                                    Clear
                                </button>
                            </div>
                        </div>
                    </div>
                    <aside className="flex min-h-80 flex-col items-center justify-center rounded-3xl border border-(--border) bg-(--surface) p-6 text-center shadow-[0_24px_80px_rgba(0,0,0,0.28)]">
                        <div
                            className="flex size-64 max-w-full items-center justify-center rounded-2xl bg-white p-3"
                            aria-live="polite"
                            aria-busy={isGenerating}
                        >
                            {currentQrCode ? (
                                <Image
                                    src={currentQrCode.dataUrl}
                                    alt="Generated QR code"
                                    width={size}
                                    height={size}
                                    unoptimized
                                    className="h-full w-full object-contain"
                                />
                            ) : (
                                <div className="flex flex-col items-center gap-3 px-5 text-(--dust-grey)/55">
                                    <QrCode
                                        size={48}
                                        strokeWidth={1.5}
                                        className="text-(--raspberry)/70"
                                        aria-hidden="true"
                                    />
                                    <p className="text-sm">
                                        {isGenerating
                                            ? "Generating QR code..."
                                            : content.trim()
                                              ? "Preparing your QR code..."
                                              : "Your QR code will appear here"}
                                    </p>
                                </div>
                            )}
                        </div>
                        <p className="mt-4 text-xs text-(--dust-grey)/45">
                            {currentQrCode
                                ? `${size} × ${size} px PNG`
                                : "Enter text or a link to get started"}
                        </p>
                    </aside>
                </div>
            </section>
        </main>
    );
}
