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

## 2026-12-14 KeyTap ad landing page (branch keytap-landing, NOT committed, NOT deployed)
- Why: Johan wants a paid campaign (Instagram, TikTok) that sends dealerships to a lead funnel, not just organic posts.
- New /keytap page (src/app/keytap/page.tsx) with its own minimal header and footer (LayoutWrapper treats it as a funnel). noindex, canonical to /products/keytap, not in the sitemap.
- New src/components/KeyTapForm.tsx: name, business, WhatsApp number, business type. Posts to the same n8n receiver as AuditForm with the same field names (email sent empty, interestArea "KeyTap demo") plus source and utm_* values. On success it pushes generate_lead to dataLayer and calls fbq / ttq if those pixels are on the page.
- Video: public/keytap/keytap.mp4 (720x1280, 4.6 MB) and poster.jpg, from the studio's 14 Dec cut of Johan's take.
- Demo button points at https://tap.aiautomations.co.za/k/keytapdemo, which does not exist until C:\Projects\keytap\supabase\seed\public-demo.sql is applied.
- Not tested: a real form submission (it would create a live lead), and whether the n8n flow accepts an empty email.
- Not done: Meta and TikTok pixels (can go in through the existing GTM container), ad versions of the shorts.
- CHANGED same day (Johan: "The leads must go directly to the ERPNext system and email"): the form no longer posts to n8n. It posts to this site's own route src/app/api/keytap-lead/route.ts, which passes the lead to the AiDa leads receiver (leads.aimate.co.za, dealer vibe-aida-keytap, header X-Api-Key from Vercel env LEADS_API_KEY). Receiver > Vibe intake (source website) > ERPNext Lead on zgroup.aimate.co.za + Vibe's notify email. Receiver row: C:\Projects\pupkewitz-leads\sql\017_aida_keytap.sql (not applied yet).
- Tested locally only: empty body 400, short phone 400, bad id 400, bot trap 200 without sending, valid lead 503 not_configured (no key on this PC). Nothing was sent anywhere.
- To go live: apply 017 + set-source-key.sh vibe-aida-keytap on aimate-db1, put the key in Vercel as LEADS_API_KEY, switch on AiDa's lead intake in Vibe (it is off), go-live.sh for the dealer, deploy, one test lead.

## 2026-12-14 (evening) KeyTap page: form and video
- Johan: the form asked the same thing twice ("Dealership or workshop name", then "Type of business"). The type question is removed from the form and the lead route; three fields remain.
- Page video is now Theko's cut (public/keytap/keytap-theko.mp4, poster-theko.jpg). Johan is not happy with his own take and may refilm.
- Meta pixel support added to src/app/layout.tsx. It stays OFF until NEXT_PUBLIC_META_PIXEL_ID is set in Vercel. When it goes on, the privacy page line "The site does not use advertising or tracking cookies" must change first.

## 2026-12-14 (late) Meta pixel on
- Johan chose the Branding Zone portfolio for AiDa's ads (it owns the Ai Dynamic Advisory page; "Business Z" is restricted by Meta). Dataset "AiDa website", ID 28932931203052916, created there and connected to ad account "Vibe Agent" (881410508372098). Conversions API box left unticked.
- Vercel production env NEXT_PUBLIC_META_PIXEL_ID set (public value). Privacy page sentence changed to name Google Analytics and the Meta pixel (wording approved by Johan).

## 2026-12-14 (late) KeyTap form: four tap questions and a lead rating
- Johan: the three-field form gave nothing to rate a lead on. Added four tap questions (business, cars a month, role, timing) in `src/content/keytapQualify.ts`, shared by the form and `/api/keytap-lead`.
- The server works out Hot / Warm / Cold and a score out of 100 and sends them as answers, so they land on the ERPNext lead's note and in the team email. They are not yet filterable fields in ERPNext.
- WhatsApp welcome is waiting on a phone number from Johan.
