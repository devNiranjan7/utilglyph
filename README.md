# UtilGlyph

UtilGlyph is a simple, fast collection of free online tools for everyday tasks. It provides focused, easy-to-use utilities in a consistent and responsive interface.

Built with Next.js and React, UtilGlyph includes search and category filtering to help you find tools quickly. All current tools run directly in the browser.

## Available tools

| Tool | Description |
| --- | --- |
| [Password Generator](app/tools/password-generator/page.js) | Generate secure passwords from 8 to 64 characters using uppercase letters, lowercase letters, numbers, and special characters. Includes one-click copy. |
| [Word Counter](app/tools/word-counter/page.js) | Analyze text with live counts for words, characters, characters without spaces, sentences, paragraphs, and estimated reading time. |
| [Calculator](app/tools/calculator/page.js) | Perform basic calculations with parentheses, percentages, decimals, and keyboard support. |
| [Digital Clock](app/tools/digital-clock/page.js) | Display the device's local time and date in 12-hour or 24-hour format. |

## Features

- Responsive layout for desktop and mobile devices
- Search by tool name or description
- Category filters
- Accessible controls and keyboard-friendly interactions
- Live, client-side calculations and text analysis
- No account or setup required
- No server dependency for the current tools

## Tech stack

- [Next.js 16](https://nextjs.org/)
- [React 19](https://react.dev/)
- [Tailwind CSS 4](https://tailwindcss.com/)
- [Lucide React](https://lucide.dev/)
- ESLint

## Getting started

Requirements:

- Node.js 20.9 or newer
- npm

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

```bash
npm run dev      # Start the development server
npm run build    # Create a production build
npm run start    # Run the production server
npm run lint     # Run ESLint
```

## Project structure

```text
utilglyph/
├── app/
│   ├── tools/          # Individual tool pages
│   ├── layout.js       # Shared app layout and metadata
│   ├── page.js         # Home page
│   └── globals.css     # Global styles
├── components/         # Reusable interface components
├── data/tools.js        # Tool definitions and categories
└── public/             # Static assets
```

## Adding a new tool

UtilGlyph is designed to grow with additional browser-based utilities. A new tool should follow the existing page and component patterns:

1. Create a route under `app/tools/<tool-name>/page.js`.
2. Add a layout when route-specific metadata or structure is needed.
3. Build the interface using the existing navbar and visual styles.
4. Add the tool to `data/tools.js` with its name, description, category, icon, route, and accent.
5. Update the README's available-tools table and the home-page metadata if needed.
6. Run `npm run lint` and `npm run build` before submitting changes.

Example tool entry:

```js
{
    id: "tool-name",
    name: "Tool Name",
    description: "Short description of the tool.",
    category: "Category",
    icon: IconComponent,
    href: "/tools/tool-name",
    accent: "raspberry",
}
```

## Planned additions

New tools can be added as separate Next.js routes without changing the core layout. Potential future additions include more developer utilities, text and formatting tools, unit converters, generators, and productivity calculators.
