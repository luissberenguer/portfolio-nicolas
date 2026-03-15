# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a personal portfolio website for Nicolás Mena, built from the Magic UI portfolio template. It's a Next.js 16 application with TypeScript, TailwindCSS v4, and shadcn/ui components.

**Key characteristics:**
- Single-file data configuration (`src/data/resume.tsx`) - all portfolio content is managed here
- Marketing site with sections: Hero, About, Education, Skills, Projects, Contact
- Responsive design with dark/light mode support via next-themes
- Blog support via MDX (Content Collections) - currently not featured in main layout
- Deployed on Vercel

## Quick Commands

**Development:**
```bash
pnpm dev          # Start dev server (http://localhost:3000 or 3001)
pnpm build        # Build for production
pnpm start        # Run production server
pnpm lint         # Run ESLint
pnpm lint:fix     # Auto-fix ESLint issues
```

## Project Structure

```
src/
├── app/                 # Next.js App Router
│   ├── page.tsx         # Main portfolio page (hero, about, skills, projects, contact)
│   ├── blog/            # Blog routes (if enabled)
│   ├── layout.tsx       # Root layout
│   └── globals.css      # Global styles and Tailwind config
├── components/
│   ├── magicui/         # Animated components (BlurFade, Dock, FlickeringGrid)
│   ├── section/         # Page section components (ProjectsSection, ContactSection)
│   ├── ui/              # shadcn/ui base components (Button, Card, Badge, etc.)
│   └── icons.tsx        # Social media icons (X, LinkedIn, YouTube, Instagram)
├── data/
│   └── resume.tsx       # **SINGLE SOURCE OF TRUTH** - All portfolio data lives here
└── mdx-components.tsx   # MDX rendering component mappings
content/                 # MDX blog posts (if blog is enabled)
```

## Customization Guide

### Update Portfolio Content

Edit `src/data/resume.tsx` - this is the only file needed to change:
- **name, initials, url, location**: Personal info
- **description**: Hero tagline
- **summary**: About section (supports Markdown)
- **avatarUrl**: Profile picture path (in `/public`)
- **skills**: Array of tech skills with icons
- **contact.social**: Social media links and icons
- **education**: School name, degree, dates, logo
- **projects**: Project cards with title, description, tech stack, links, image
- **work**: Employment history (currently empty array - section disabled)

### Add/Remove Sections

Main page sections are in `src/app/page.tsx`:
- **Disabled sections** (commented out): Work Experience, Hackathons, Blog
- **Active sections**: Hero, About, Education, Skills, Projects, Contact
- To re-enable or disable sections, modify the JSX in `page.tsx`

### Images

All images stored in `/public`:
- `me.avif` - Profile avatar
- Project images: `{projectname}.avif`
- `universidad_sevilla.png` - Education logo

Next.js automatically optimizes images in `/public` via the Image component.

### Styling

- **Theme variables**: `src/app/globals.css` (Tailwind CSS v4 with custom properties)
- **Component styles**: TailwindCSS utility classes + CVA (class-variance-authority)
- **Dark mode**: Handled by `next-themes` (see `ThemeProvider` in `src/components/theme-provider.tsx`)
- **Animations**: Motion library (successor to Framer Motion) for smooth transitions

## Key Dependencies

- **next 16.1.1** - React framework with App Router
- **react 19.2.3** - UI library
- **tailwindcss 4.1.18** - Utility-first CSS
- **shadcn/ui** - Component library (Radix UI primitives + TailwindCSS)
- **motion 12.23.27** - Animation library
- **content-collections 0.2.1** - Static content management for MDX blog
- **next-themes 0.4.6** - Dark/light mode toggle
- **lucide-react** - Icon library

## Deployment

**Vercel** is the target deployment platform:
1. Push to GitHub repository `portfolio-nicolas`
2. Connect repo to Vercel dashboard
3. Vercel auto-deploys on every push to main
4. Environment variables (if needed) configured in Vercel dashboard

**Build output**: Static site with some dynamic routes (blog posts use SSG)

## Notes for Future Work

- **Unused imports**: `WorkSection` removed from `page.tsx` (work section disabled)
- **Unused components**: `hackathons-section.tsx` and `work-section.tsx` deleted from codebase
- **Blog**: Content Collections configured but blog section not displayed in main layout
- **Skills icons**: Using placeholder icons (Nodejs for Framer, Python for PostHog, etc.) - replace with actual brand icons if needed
