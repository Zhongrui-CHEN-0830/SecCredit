# SecureCredit

A privacy-preserving credit scoring system powered by Federated Learning.

This is the project showcase website for SecureCredit — built with Next.js 15, TypeScript, and Tailwind CSS 4. It features a dark glassmorphism design inspired by [codewiki.google](https://codewiki.google), with scroll-triggered animations and zero animation library dependencies.

## Features

- **7 Homepage Sections**: Hero (with CSS network animation), About, Timeline, TechStack, Research, Experiments, Contact
- **MDX Research Notes**: Drop `.mdx` files into `content/research/` to publish paper reading notes
- **Dark / Light Theme**: CSS variable-based theming with anti-flash script
- **Glassmorphism UI**: Glass cards + animated glow borders via `@property` + `conic-gradient`
- **Zero-dependency Animations**: Intersection Observer + CSS keyframes (no framer-motion)
- **Static Export**: Fully static site, deployable to Vercel / GitHub Pages / any CDN

## Tech Stack

| Layer | Tool |
|-------|------|
| Framework | Next.js 15 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS 4 |
| Content | MDX (next-mdx-remote + gray-matter) |
| Fonts | Inter + JetBrains Mono (next/font/google) |
| Deploy | Vercel |

## Getting Started

```bash
npm install
npm run dev
```

## Build & Preview

```bash
npm run build
npx serve out
```

## Adding Content

- **Research notes**: Add `.mdx` files to `content/research/` with frontmatter (`title`, `date`, `summary`, `tags`)
- **Timeline milestones**: Edit `content/timeline.json`
- **Tech stack cards**: Edit `content/techstack.json`
- **Experiment data**: Edit `content/experiments.json`

No code changes needed — just add data files and rebuild.

## Project Structure

```
securecredit-site/
├── content/            # Data files + MDX articles
├── public/             # Static assets
├── src/
│   ├── app/            # Next.js App Router pages
│   ├── components/     # UI components (layout, sections, ui, mdx)
│   ├── hooks/          # useTheme, useIntersection
│   ├── lib/            # Content loaders, font config
│   └── types/          # Shared TypeScript types
├── next.config.ts
├── tailwind.config.ts
└── package.json
```

## License

MIT
