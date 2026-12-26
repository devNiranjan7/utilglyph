import { tools } from "@/data/tools";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

export default function sitemap() {
    const paths = ["/", ...tools.map((tool) => tool.href)];

    return paths.map((path) => ({
        url: new URL(path, siteUrl).toString(),
    }));
}
