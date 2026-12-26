import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const accentStyles = {
    raspberry: "bg-[#d64550]/15 text-[#d64550]",
    teal: "bg-[#0f8b8d]/15 text-[#0f8b8d]",
    lavender: "bg-[#7b5e7b]/25 text-[#dad2d8]",
};

export default function ToolCard({ tool }) {
    const Icon = tool.icon;

    return (
        <Link
            href={tool.href}
            className="group relative rounded-2xl border border-(--border) bg-(--surface) p-6 transition-all duration-300 hover:-translate-y-1 hover:border-(--raspberry)/60 hover:bg-(--surface-hover)"
        >
            <div className="flex items-start justify-between">
                <div
                    className={`flex h-12 w-12 items-center justify-center rounded-xl ${accentStyles[tool.accent] || accentStyles.raspberry}`}
                >
                    <Icon size={23} />
                </div>
                <ArrowUpRight
                    size={19}
                    className="text-(--dust-grey)/40 transition-all duration-200 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-(--raspberry)"
                />
            </div>
            <div className="mt-6">
                <h3 className="text-lg font-semibold text-(--foreground)">
                    {tool.name}
                </h3>
                <p className="mt-2 min-h-12 text-sm leading-6 text-(--dust-grey)/60">
                    {tool.description}
                </p>
            </div>
            <div className="mt-5">
                <span className="rounded-full border border-(--border) px-3 py-1 text-xs text-(--dust-grey)/70">
                    {tool.category}
                </span>
            </div>
        </Link>
    );
}
