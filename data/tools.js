import { LockKeyhole, FileText, Calculator, Clock, QrCode } from "lucide-react";

export const tools = [
    {
        id: "password-generator",
        name: "Password Generator",
        description:
            "Generate strong and secure passwords with custom options.",
        category: "Developer",
        icon: LockKeyhole,
        href: "/tools/password-generator",
        accent: "raspberry",
    },
    {
        id: "word-counter",
        name: "Word Counter",
        description:
            "Count words, characters, sentences and paragraphs instantly.",
        category: "Productivity",
        icon: FileText,
        href: "/tools/word-counter",
        accent: "teal",
    },
    {
        id: "calculator",
        name: "Calculator",
        description: "Perform everyday mathematical calculations with ease.",
        category: "Calculators",
        icon: Calculator,
        href: "/tools/calculator",
        accent: "lavender",
    },
    {
        id: "digital-clock",
        name: "Digital Clock",
        description: "Check the current time with a clean and simple clock.",
        category: "Productivity",
        icon: Clock,
        href: "/tools/digital-clock",
        accent: "raspberry",
    },
    {
        id: "qrcode-generator",
        name: "QR Code Generator",
        description: "Create and download QR codes for links and text.",
        category: "Developer",
        icon: QrCode,
        href: "/tools/qrcode-generator",
        accent: "teal",
    },
];

export const categories = ["All", "Productivity", "Developer", "Calculators"];
