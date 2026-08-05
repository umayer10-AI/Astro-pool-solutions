# Aqua Pool Solutions

Premium Astro website for a Singapore swimming pool company.

## Stack

- Astro 7
- JavaScript
- Tailwind CSS 4
- Sanity CMS schemas
- Static SEO pages with sitemap and robots.txt

## Commands

```bash
npm install
npm run dev
npm run build
npm run sanity
```

## Sanity

Copy `.env.example` to `.env` and set your Sanity project ID and dataset. The site includes schemas for services, service categories, projects, project categories, blogs, authors, testimonials, FAQ, team members, gallery, media library, settings, navigation, footer, SEO, homepage, about page, contact page, and global CTA content.

The current Astro pages use polished local fallback data from `src/data/site.js`, so the website runs immediately before connecting live CMS queries.

## Pages

- `/`
- `/about`
- `/services`
- `/services/[main-service]`
- `/services/[sub-service]`
- `/projects`
- `/blog`
- `/blog/[slug]`
- `/faq`
- `/contact`
