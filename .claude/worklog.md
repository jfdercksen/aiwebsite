# Worklog

## 2026-12-03 - SEO rebuild (branch seo-rebuild, NOT committed, NOT deployed)
- Why: live site had no robots.txt/sitemap, one shared title, headline keyword nobody searches, stale off-brand pages with invented case studies.
- Structure: content lives as typed data in src/content (types.ts is the contract). Templates: components/site/Landing.tsx (services, industries, products, FDE), Hub.tsx, app/work/[slug], app/insights/[slug].
- 50 static pages: home, 10 services, 4 industries, 6 products, 9 case studies, 7 articles, FDE, about, contact, audit, legal.
- SEO: app/robots.ts, app/sitemap.ts, per-page title/description/canonical, JSON-LD (ProfessionalService, WebSite, Service, FAQPage, Article, BreadcrumbList), opengraph-image, 308 redirects for old URLs in next.config.ts.
- Env vars (set in Vercel when ready): NEXT_PUBLIC_GSC_VERIFICATION, NEXT_PUBLIC_BING_VERIFICATION, NEXT_PUBLIC_GA_ID.
- Rules for copy: no client names, no invented numbers, no AiDa prices, no em dashes.
- Open with Johan: phone number (087 808 3454 on site vs 082 772 8254 in brochure), the 117 423 figure source, whether KeyTap / Training Video Studio / Z-Books go public, deploy go-ahead.

## 2026-12-03 (later) - deployed and connected to Google
- Deployed to main (Vercel). Search Console: URL-prefix property https://www.aiautomations.co.za/ verified by public/google98f1ee523c0ca7d1.html (keep the file), sitemap.xml submitted.
- Analytics: new account "Ai Dynamic Advisory", property "aiautomations.co.za", stream "AiDa website", measurement ID G-DJ59KWBBLZ, Google tag GTM-MFGJT9W6 set as the default in src/app/layout.tsx. page_view confirmed firing on the live site.
- Both sit under Johan's personal Google login. Bing Webmaster Tools not done: needs Johan to sign in first.
