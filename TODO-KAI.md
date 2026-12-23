# What I still need from Kai

Each item is also marked `TODO(kai)` in code. Until it's filled in, the site shows nothing (or a neutral fallback) in its place.

1. ~~Capri live site URL~~: done (capripizzakitchen.vercel.app). Add repo links to `capri.links` too if the repos ever go public.
2. ~~Email and LinkedIn~~: done (kaikhedun@gmail.com and linkedin.com/in/kaiyur-khedun-32215a2b4).
3. ~~BCom institution and year~~: done from your certificate (Bachelor of Commerce, Marketing Management, with distinction, The IIE, 2023). **Still needed: the year of your Google IT Support certificate, and the exact title and year of your Control4 certificate** (`content/cv.ts` → `certifications`).
4. ~~Exact name of the Computer Science degree~~: Bachelor of Computer and Information Sciences in Application Development (BCAD), passed with distinction. Check the year (2026) matches your certificate when you get it.
5. **DailyClicker vs DailyLicker:** which is the final name? The site says DailyClicker for now.
6. ~~Optional photo for the intro~~: no longer needed. The new intro is the road-trip scene.
7. **Screenshots for project covers**: `public/work/<slug>/cover.webp`. Redline has one; until then, each other project shows its own painted-sky illustration.
8. ~~CV as a PDF~~: done. `public/cv/Kaiyur-Khedun-CV.pdf` is now the designed one-page CV (Junior Software Developer). Running `npm run cv:pdf` would replace it with a print of `/cv`, so only do that if you want the plain version back.
9. **Domain name**, and whether to reuse the existing Vercel project. On Vercel the site's address (social previews, sitemap) comes from the production domain automatically; add a custom domain there, or set `NEXT_PUBLIC_SITE_URL` (`lib/site.ts`).
10. Keep or delete `legacy/` (the old Berserk site) once the new one is live?
11. **Tetherfall: what did you build?** The "What I built" list is left out until you fill it in.
12. **CV phone number** (optional): `content/cv.ts` → `phone`. Email and LinkedIn are in.
13. ~~Languages~~: done (C#, Java, Python, JavaScript, TypeScript, Kotlin, SQL).
14. *Optional:* the event or module where Capri won Best Design, Best Solution and Best Presentation, if you'd like it named.
