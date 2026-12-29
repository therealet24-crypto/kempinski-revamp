# Purposefully Served — Capitol Kempinski Sustainability Showcase

An interactive sustainability decision-support microsite conceptualized for **The Capitol Kempinski Hotel Singapore**, created during a Y3S1 polytechnic marketing project to translate dense, jargon-heavy ESG reports into scannable pages tailored for **wedding planners and corporate SME event buyers**.

**Live Demo:** https://capitolkempinski.vercel.app

## Problem → System → Outcome

- **Problem:** Hospitality sustainability reports are often long, technical PDFs full of corporate jargon—hard for busy wedding planners and SME organizers to quickly turn into booking decisions.
- **System:** A multi-page React + TypeScript web experience that restructures sustainability metrics into audience-specific views (`Overview`, `Weddings`, `Corporate`), interactive lifecycle stages (`Pre-Event`, `During Event`, `Post-Event`), a Sankey impact flow visualization, and contextual detail drawers.
- **Outcome:** Replaced static slide mockups with a live, navigable stakeholder microsite anchored on cited group ESG benchmarks and explicit transparency notes.

## Key Features

- **Audience-Specific Routes:** Dedicated pages for general overview (`/`), weddings (`/weddings`), and corporate events (`/corporate`).
- **Interactive ESG Storytelling:** Lifecycle stage breakdowns, animated metric counters, Sankey flow card (`SankeyFlowCard.tsx`), storybook carousels, and slide-over detail drawers citing source disclosures.
- **Typed Data Layer:** Structured TypeScript dataset (`src/data/esgData.ts`) separating content, metrics, and citations cleanly from UI components.
- **Epistemic Transparency:** Clear portfolio disclaimer on all pages noting that inquiry forms are non-functional mock-ups and no data is collected or stored.

## Tech Stack

- **Frontend:** React 19, TypeScript 5.8, React Router 7, Tailwind CSS v4, Motion, Lucide React
- **Build:** Vite 6

## Run Locally

```bash
npm install
npm run dev      # start Vite dev server
npm run build    # type-check (tsc -b) and build production bundle
```

> **Disclaimer:** Concept demonstration created for educational/portfolio purposes only. Not affiliated with, endorsed by, or operated by Kempinski Hotels S.A. or The Capitol Kempinski Hotel Singapore. All forms are non-functional mock-ups; no data is collected or stored.
