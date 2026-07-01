# Data Engineer & Analyst Portfolio

A sleek, minimal portfolio website showcasing data engineering and analysis projects. Built with Next.js, Tailwind CSS, and shadcn/ui.

## Features

- Fully responsive and accessible
- Dark mode optimized with toggle switch
- Dynamic project filtering by role tags: All, Data Engineering, Data Analysis
- Framer Motion animations for smooth page transitions
- Clean project detail modal views with architecture placeholders
- shadcn/ui components (Card, Button, Badge)

## Setup

```bash
# Install dependencies
npm install

# Run development server
npm run dev
```

## Project Structure

```
src/
├── app/
│   ├── layout.tsx      # Root layout with font configuration
│   ├── page.tsx        # Home page with hero and role highlights
│   └── projects/
│       └── page.tsx    # Projects grid with filtering
├── components/
│   ├── ui/             # shadcn/ui components (Button, Badge, Card)
│   │   ├── badge.tsx
│   │   ├── button.tsx
│   │   ├── card.tsx
│   │   └── index.ts
│   ├── header.tsx        # Site header with theme toggle
│   ├── theme-toggle.tsx  # Dark/light mode switcher
│   ├── filter-tabs.tsx   # Role filter buttons
│   ├── project-card.tsx  # Project card component
│   └── project-detail.tsx # Modal for project details
└── data/
    └── projects.ts     # Project data configuration
```

## Deployment

```bash
npm run build
npm start
```