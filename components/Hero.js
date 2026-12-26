import SearchBar from "./SearchBar";
import { Sparkles } from "lucide-react";

export default function Hero({ search, setSearch }) {
    return (
        <section className="px-6 pb-16 pt-20 text-center sm:pt-28">
            <div className="mx-auto max-w-3xl">
                <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-(--border) bg-(--surface) px-4 py-2 text-xs text-(--dust-grey)">
                    <Sparkles size={14} className="text-(--raspberry)" />
                    Simple tools. Everyday solutions.
                </div>
                <h1 className="text-4xl font-bold leading-tight tracking-tight sm:text-5xl md:text-6xl">
                    Everything you need,
                    <span className="block text-(--raspberry)">
                        in one place.
                    </span>
                </h1>
                <p className="mx-auto mt-6 max-w-xl text-sm leading-7 text-(--dust-grey)/70 sm:text-base">
                    A collection of simple, powerful and free online tools
                    designed to make your everyday tasks easier.
                </p>
                <SearchBar search={search} setSearch={setSearch} />
                <p className="mt-4 text-xs text-(--dust-grey)/50">
                    Explore useful tools without unnecessary complexity.
                </p>
            </div>
        </section>
    );
}
