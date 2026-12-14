# Project rules

- The app runs on TanStack Start with file routes in `src/routes/`; pages stay in `src/pages/` and route files only wire them up — keeps every page server-rendered for search engines without duplicating page code.
- Per-page titles, meta tags and JSON-LD render from page components (`SEOHead`, the local `Helmet` passthrough) and React hoists them into the server HTML; sitewide head tags, Google tags and the Organization/LocalBusiness graph live in `src/routes/__root.tsx` — one source per tag, no duplicates.
- City service page copy lives in `src/data/cityLocalProfiles.ts`, `serviceLocalAngles.ts` and `cityServiceCopy.ts` — keeps every city page distinct and the server HTML identical to visible content.
- Expanded city hub copy lives in `src/data/cityLandingContent.ts` and renders through the existing service-area page — preserves established city URLs without competing duplicate landing pages.
- Core service hub titles, H1s, descriptions, long-form sections and FAQs live in `src/data/coreServiceSeo.ts` — one source for the page and its FAQ schema.
- City text fields in `serviceAreas.ts` are derived from the local profiles at export time — prevents invented testimonials or unsupported claims from reappearing on city hubs.
- Contact form, Google reviews and review-request emails run as server functions in `src/lib/*.functions.ts`; the auth email hook, blog generators and MCP server stay as backend functions because external callers or schedules depend on their URLs.
- The Google reviews feed reads the verified "JSG Liquidators LLC" listing through the google_business_profile connector gateway with pinned account/location IDs in `getGoogleReviews.functions.ts` (env-overridable); never route it through Places searchText, which finds no match for the business.
- The Ask JSG chat streams from `src/routes/api/chat.ts`; its knowledge is built from the site's data files in `src/server/ai/askJsgContext.ts` — answers stay in sync with page content.
- Search-only blog copy lives in `src/data/pageSearchMetadata.ts`; page metadata uses this shared map without changing visible article titles or body content, so summaries stay concise and factual.
- Keep keyword-first titles within 65 characters; omit the appended brand suffix when it would exceed that limit rather than truncating the service or location.
- Blog detail loaders throw `notFound()` for absent published articles instead of returning empty data, preventing blank successful responses for missing posts.
- Public business profile links are shared by the footer and sitewide schema through `src/data/businessProfiles.ts` — keeps both lists and exact URLs in sync.
- The private SEO report joins shared business profiles with admin-only `seo_profile_checks` records; dates and evidence are saved manually, never inferred from page opens or presented as automated checks.
- Every lead form requires a service from `src/lib/leadServices.ts` and runs `screenSubmission` (`src/lib/leadScreening.server.ts`) before any email; solicitations go to admin-only `filtered_submissions` with no email, and any screening failure sends the lead — a real lead must never be lost to the filter.
- All site emails send from the constants in `src/lib/formNotificationEmail.ts` (verified domain) — never onboarding@resend.dev.
- Meta Pixel uses the shared advertising permission gate for initialization and page/lead events; only confirmed contact notifications return a deduplicated Lead event ID, so failed submissions and filtered solicitations never count as evaluation leads.
