import { Sparkles, Zap, ShieldCheck } from "lucide-react";

const features = [
    {
        icon: Sparkles,
        title: "Simple to Use",
        description:
            "Clean interfaces designed to make everyday tasks effortless.",
    },
    {
        icon: Zap,
        title: "Quick and Efficient",
        description:
            "Get things done quickly without unnecessary steps or complexity.",
    },
    {
        icon: ShieldCheck,
        title: "Free and Accessible",
        description: "Useful tools available whenever you need them.",
    },
];

export default function About() {
    return (
        <section id="about" className="mx-auto max-w-7xl px-6 py-20">
            <div className="mx-auto max-w-2xl text-center">
                <span className="text-sm font-medium text-(--raspberry)">
                    ABOUT UTILGLYPH
                </span>
                <h2 className="mt-4 text-3xl font-bold sm:text-4xl">
                    Useful tools,{" "}
                    <span className="text-(--raspberry)">
                        without the hassle.
                    </span>
                </h2>
                <p className="mt-5 text-sm leading-7 text-(--dust-grey)/70 sm:text-base">
                    UtilGlyph brings together a collection of simple, practical
                    and accessible online tools designed to make your everyday
                    digital tasks easier.
                </p>
            </div>
            <div className="mt-12 grid gap-5 md:grid-cols-3">
                {features.map((feature) => {
                    const Icon = feature.icon;
                    return (
                        <div
                            key={feature.title}
                            className="rounded-2xl border border-(--border) bg-(--surface) p-6 transition-all duration-300 hover:-translate-y-1 hover:border-(--raspberry)/50"
                        >
                            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-(--raspberry)/15 text-(--raspberry)">
                                <Icon size={23} />
                            </div>
                            <h3 className="mt-5 text-lg font-semibold">
                                {feature.title}
                            </h3>
                            <p className="mt-2 text-sm leading-6 text-(--dust-grey)/60">
                                {feature.description}
                            </p>
                        </div>
                    );
                })}
            </div>
        </section>
    );
}
