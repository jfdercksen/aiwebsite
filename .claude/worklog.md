# Worklog

## 2026-12-03 - SEO rebuild (branch seo-rebuild, NOT committed, NOT deployed)
- Why: live site had no robots.txt/sitemap, one shared title, headline keyword nobody searches, stale off-brand pages with invented case studies.
- Structure: content lives as typed data in src/content (types.ts is the contract). Templates: components/site/Landing.tsx (services, industries, products, FDE), Hub.tsx, app/work/[slug], app/insights/[slug].
- 50 static pages: home, 10 services, 4 industries, 6 products, 9 case studies, 7 articles, FDE, about, contact, audit, legal.
- SEO: app/robots.ts, app/sitemap.ts, per-page title/description/canonical, JSON-LD (ProfessionalService, WebSite, Service, FAQPage, Article, BreadcrumbList), opengraph-image, 308 redirects for old URLs in next.config.ts.
- Env vars (set in Vercel when ready): NEXT_PUBLIC_GSC_VERIFICATION, NEXT_PUBLIC_BING_VERIFICATION, NEXT_PUBLIC_GA_ID.
- Rules for copy: no client names, no invented numbers, no AiDa prices, no em dashes.
- Open with Johan: phone number (087 808 3454 on site vs 082 772 8254 in brochure), the 117 423 figure source, whether KeyTap / Training Video Studio / Z-Books go public, deploy go-ahead.
