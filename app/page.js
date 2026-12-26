"use client";

import { useMemo, useState } from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import CategoryFilter from "@/components/CategoryFilter";
import ToolsGrid from "@/components/ToolsGrid";
import About from "@/components/About";
import Footer from "@/components/Footer";
import { tools } from "@/data/tools";

export default function Home() {
    const [search, setSearch] = useState("");
    const [activeCategory, setActiveCategory] = useState("All");

    const filteredTools = useMemo(() => {
        return tools.filter((tool) => {
            const matchesSearch =
                tool.name.toLowerCase().includes(search.toLowerCase()) ||
                tool.description.toLowerCase().includes(search.toLowerCase());

            const matchesCategory =
                activeCategory === "All" || tool.category === activeCategory;

            return matchesSearch && matchesCategory;
        });
    }, [search, activeCategory]);

    return (
        <main className="min-h-screen">
            <Navbar />
            <div id="main-content">
                <Hero search={search} setSearch={setSearch} />
            </div>
            <section id="tools" className="mx-auto max-w-7xl px-6 py-12" aria-label="Available tools">
                <CategoryFilter
                    activeCategory={activeCategory}
                    setActiveCategory={setActiveCategory}
                />
                <ToolsGrid tools={filteredTools} />
            </section>
            <About />
            <Footer />
        </main>
    );
}
