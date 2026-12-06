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

## 2026-12-03 Bing Webmaster Tools
- Site added and verified under the johan@z-group.co.za Microsoft account, by msvalidate.01 meta tag in src/app/layout.tsx (must stay).
- sitemap.xml submitted. An old dead entry (aiautomations.co.za/wp-sitemap.xml, 2025, status Error) is still listed; left in place.
- GA4: wizard finished, Realtime confirmed receiving page views.

## 2026-12-03 Google Business Profile
- Created "Ai Dynamic Advisory" under the dercksenjf Google account: Software company, 128 Oxford Street Ferndale Randburg 2194 (address shown, Johan chose this), service area Gauteng, 087 808 3454, website, Mon-Fri 08:00-17:00, description.
- NOT verified: only method offered is a business video, which Johan must record on his phone. Profile is not public until then.
- Same address as the verified Branding Zone profile in the same account.
- Skipped: photos, Google Ads credit offer, Workspace trial.

## 2026-12-06 Company brain (not yet committed or deployed)
- Johan: the Brain is what FDE is about and must be the focus of the site, with a CTA.
- New /company-brain page with an interactive graph (src/components/brain/BrainGraph.tsx, data in src/content/brain.ts). Graph is modelled on our own brain: roles and sectors only, no client or people names; project nodes are the published /work case studies; the four counts are real (refresh brainFacts when they change).
- Home: graph replaces the run log in the hero, new section 01 "The company brain", sections renumbered to 11. H1 keyword unchanged (AI automation South Africa).
- Menu "The Brain", footer link, sitemap entry, FDE page lead/step 1/FAQ mention the brain.
- Local preview uses `next start` on port 3123, so run `npm run build` before previewing.
