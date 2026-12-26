import { categories } from "@/data/tools";

export default function CategoryFilter({ activeCategory, setActiveCategory }) {
    return (
        <div className="mb-8 flex flex-wrap items-center justify-center gap-3" role="group" aria-label="Filter tools by category">
            {categories.map((category) => {
                const isActive = activeCategory === category;
                return (
                    <button
                        key={category}
                        onClick={() => setActiveCategory(category)}
                        aria-pressed={isActive}
                        className={`rounded-full border px-5 py-2 text-sm transition-all duration-200 ${
                            isActive
                                ? "border-(--raspberry) bg-(--raspberry) text-white"
                                : "border-(--border) bg-(--surface) text-(--dust-grey) hover:border-(--raspberry) hover:text-white"
                        }`}
                    >
                        {category}
                    </button>
                );
            })}
        </div>
    );
}
