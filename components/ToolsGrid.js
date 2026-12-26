import { SearchX } from "lucide-react";
import ToolCard from "./ToolCard";

export default function ToolsGrid({ tools }) {
    if (tools.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center py-20 text-center">
                <SearchX size={40} className="mb-4 text-(--dusty-lavender)" />
                <h3 className="text-lg font-semibold">No tools found</h3>
                <p className="mt-2 text-sm text-(--dust-grey)/60">
                    Try another search or select a different category.
                </p>
            </div>
        );
    }

    return (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {tools.map((tool) => (
                <ToolCard key={tool.id} tool={tool} />
            ))}
        </div>
    );
}
