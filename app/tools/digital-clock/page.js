"use client";

import { useEffect, useState } from "react";
import { CalendarDays, Clock3, Monitor } from "lucide-react";
import Navbar from "@/components/Navbar.js";

function FlipUnit({ label, value }) {
    return (
        <div className="flex flex-col items-center gap-2 sm:gap-3">
            <div className="flex gap-1 sm:gap-2" aria-hidden="true">
                {value.split("").map((digit, index) => (
                    <span
                        key={`${label}-${index}-${digit}`}
                        className="clock-flip-card flex h-[clamp(3.25rem,18vw,7rem)] w-[clamp(2.15rem,11vw,5.5rem)] items-center justify-center rounded-lg text-[clamp(2rem,11vw,5.25rem)] font-semibold leading-none sm:rounded-xl"
                    >
                        <span className="clock-flip-digit">{digit}</span>
                    </span>
                ))}
            </div>
            <span className="text-[0.6rem] font-medium uppercase tracking-[0.2em] text-(--dust-grey)/45 sm:text-xs">
                {label}
            </span>
        </div>
    );
}

export default function DigitalClock() {
    const [now, setNow] = useState(null);
    const [use24Hour, setUse24Hour] = useState(false);

    useEffect(() => {
        const updateTime = () => setNow(new Date());
        updateTime();

        let intervalId;
        const timeoutId = window.setTimeout(
            () => {
                updateTime();
                intervalId = window.setInterval(updateTime, 1000);
            },
            1000 - (Date.now() % 1000),
        );

        return () => {
            window.clearTimeout(timeoutId);
            window.clearInterval(intervalId);
        };
    }, []);

    const hours = now
        ? String(
              use24Hour ? now.getHours() : now.getHours() % 12 || 12,
          ).padStart(2, "0")
        : "--";
    const minutes = now ? String(now.getMinutes()).padStart(2, "0") : "--";
    const seconds = now ? String(now.getSeconds()).padStart(2, "0") : "--";
    const meridiem = now ? (now.getHours() >= 12 ? "PM" : "AM") : "";
    const timeZone = now
        ? new Intl.DateTimeFormat(undefined, {
              timeZoneName: "short",
          })
              .formatToParts(now)
              .find((part) => part.type === "timeZoneName")?.value
        : "";

    return (
        <main id="main-content" className="min-h-screen">
            <Navbar />
            <section className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-16">
                <div className="mb-9 text-center sm:mb-12">
                    <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-(--border) bg-(--surface) px-3 py-1.5 text-xs font-medium text-(--dust-grey)/75">
                        <Clock3 size={14} className="text-(--raspberry)" />
                        Your time, at a glance
                    </div>
                    <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
                        Digital Clock
                    </h1>
                    <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-(--dust-grey)/60 sm:text-base">
                        A little moment of clarity. Showing the time on your
                        device.
                    </p>
                </div>
                <div className="relative mx-auto max-w-3xl overflow-hidden rounded-3xl border border-(--border) bg-[#2b1212] px-4 py-6 shadow-[0_24px_80px_rgba(0,0,0,0.28)] sm:px-10 sm:py-10">
                    <div className="pointer-events-none absolute -right-20 -top-32 h-72 w-72 rounded-full bg-(--raspberry)/10 blur-3xl" />
                    <div className="relative mb-8 flex flex-wrap items-center justify-between gap-4">
                        <div className="flex items-center gap-3">
                            <span className="flex size-10 items-center justify-center rounded-xl border border-(--border) bg-white/5 text-(--raspberry)">
                                <Monitor size={18} />
                            </span>
                            <div>
                                <p className="text-sm font-semibold text-(--foreground)">
                                    Local time
                                </p>
                                <p className="mt-0.5 text-xs text-(--dust-grey)/50">
                                    {timeZone || "Your device's time zone"}
                                </p>
                            </div>
                        </div>
                        <div
                            className="flex rounded-full border border-(--border) bg-black/20 p-1"
                            aria-label="Time format"
                        >
                            {[false, true].map((is24Hour) => (
                                <button
                                    key={String(is24Hour)}
                                    type="button"
                                    onClick={() => setUse24Hour(is24Hour)}
                                    aria-pressed={use24Hour === is24Hour}
                                    className={`rounded-full px-3 py-1.5 text-xs font-medium transition-colors ${
                                        use24Hour === is24Hour
                                            ? "bg-(--raspberry) text-white"
                                            : "text-(--dust-grey)/55 hover:text-(--foreground)"
                                    }`}
                                >
                                    {is24Hour ? "24-hour" : "12-hour"}
                                </button>
                            ))}
                        </div>
                    </div>
                    <div
                        className="relative flex items-center justify-center gap-2 sm:gap-5"
                        aria-label={
                            now
                                ? `${hours}:${minutes}:${seconds}${use24Hour ? "" : ` ${meridiem}`}`
                                : "Loading local time"
                        }
                        role="timer"
                        aria-live="off"
                    >
                        <FlipUnit label="Hours" value={hours} />
                        <span className="mb-5 text-2xl font-light text-(--raspberry)/80 sm:mb-7 sm:text-5xl">
                            :
                        </span>
                        <FlipUnit label="Minutes" value={minutes} />
                        <span className="mb-5 text-2xl font-light text-(--raspberry)/80 sm:mb-7 sm:text-5xl">
                            :
                        </span>
                        <FlipUnit label="Seconds" value={seconds} />
                        {!use24Hour && (
                            <span className="mb-5 w-7 text-xs font-semibold tracking-wider text-(--dust-grey)/65 sm:mb-7 sm:w-10 sm:text-sm">
                                {meridiem}
                            </span>
                        )}
                    </div>
                    <div className="relative mt-8 flex items-center justify-center gap-2 border-t border-(--border) pt-6 text-sm text-(--dust-grey)/65 sm:mt-10 sm:pt-7">
                        <CalendarDays
                            size={16}
                            className="shrink-0 text-(--raspberry)"
                        />
                        <span>
                            {now
                                ? new Intl.DateTimeFormat(undefined, {
                                      weekday: "long",
                                      month: "long",
                                      day: "numeric",
                                      year: "numeric",
                                  }).format(now)
                                : " "}
                        </span>
                    </div>
                </div>
                <p className="mt-6 text-center text-xs text-(--dust-grey)/40">
                    Automatically follows your device’s local time and time
                    zone.
                </p>
            </section>
        </main>
    );
}
