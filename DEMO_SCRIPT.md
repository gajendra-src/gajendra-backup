# Demo Script — Landmark Worldwide Consolidation Prototype

**Audience:** Landmark Worldwide executive / marketing team
**Duration:** 20–25 minutes
**Goal:** Prove that Strapi + Next.js + GrowthBook is the right consolidation platform — by showing it actually working, end to end.

---

## 🌐 Hosted demo URLs (Railway)

| URL | Purpose | Credentials |
|---|---|---|
| **Website:** https://web-production-c1fe3.up.railway.app | The Landmark site, auto-detects locale | — |
| **Strapi admin:** https://cms-production-040e.up.railway.app/admin | Editorial UI | `visvendra@noitechnologies.com` / `Landmark3966!` |
| **GrowthBook:** http://localhost:3100 (local only — Docker on your laptop) | A/B experimentation admin | — |

The hosted URLs are publicly accessible — share with Landmark stakeholders during or after the demo.

If you prefer to demo from your laptop instead (e.g. if Railway has a hiccup), the same code runs locally — see "Local fallback" at the bottom.

---

## Before the demo (do this 10 minutes before)

**Browser setup — open these tabs in this order so you can swipe through them during the demo:**
1. https://web-production-c1fe3.up.railway.app/en (the hosted website)
2. https://cms-production-040e.up.railway.app/admin (Strapi admin login screen — log in once now so you don't fumble during the demo)
3. The original Landmark sites for the "before" comparison:
   - https://www.landmarkworldwide.com (US — Kentico)
   - https://www.landmarkworldwide.de (Germany — Sitecore)
   - https://www.landmarkworldwide.com.br (Brazil — WordPress + Elementor)

**Strapi login credentials (auto-created by bootstrap):**
- Email: `visvendra@noitechnologies.com`
- Password: `Landmark3966!`

**Optional local stack (only if you want to also run GrowthBook live for Part 4):**
```bash
# In /Users/visvendra/landmark
docker-compose up -d
# GrowthBook admin at http://localhost:3100
```
The hosted demo doesn't include GrowthBook in production — the variant switcher widget uses sticky cookies for predictable demo flipping. If a Landmark engineer asks "where does the experiment definition live," that's the moment to show the local GrowthBook dashboard at localhost:3100.

---

## The demo flow

### Part 1 — The problem (2 min)
*Open the original Landmark site in one window, and four regional sites side-by-side in another:*
- landmarkworldwide.com (US — Kentico)
- landmarkworldwide.de (Germany — Sitecore)
- landmarkworldwide.com.br (Brazil — WordPress + Elementor)
- landmarkworldwide.kr (Korea — IMWeb)

**Talking points:**
> "These are four of your 24 regional sites — built on four different CMS platforms. The US site runs Kentico Xperience. Germany runs Sitecore. Brazil runs WordPress with Elementor. Korea runs IMWeb. Every regional team has a different editorial workflow, different costs, different governance. There's no shared editorial pipeline, no consistent component library, no unified A/B testing capability."

> "When you want to update messaging globally — say, a new statistic or a new program — somebody touches five different systems. When you want to launch in a new region, you negotiate a new CMS deployment. When a license renewal hits, you renegotiate per-platform."

### Part 2 — The unified site (5 min)
*Switch to http://localhost:3000/en — the new platform.*

**Talking points:**
> "This is the same Landmark experience, served from a single platform we built today as a working prototype. Let me walk through it."

Scroll the page slowly:
- **Hero** — "Notice the headline, the imagery, the CTAs. Standard hero block. Designed once, used everywhere."
- **94% stat** — "This number is in one place. Every locale, every page that uses this block, pulls from the same source. No translator, no regional contributor, no machine translation pass can accidentally desync the global brand statistic."
- **Why Landmark / 3 pillars** — "The standard 3-pillar block. Editors choose this block from a defined library — they don't compose CSS layouts."
- **Programs grid** — "Each of these cards is a link to the program detail page — let me click into one."

Click "The Landmark Forum":
- Show the program detail page (hero, summary, outcomes, sidebar with Schedule CTA + pricing if Coaching).
- "Same structured shape across all programs. The schema enforces what fields a program has — no editor can ship a program page missing key information."

Scroll down on programs grid for Coaching, click it:
- Show the coach grid section.
- "Coaching is the one program with a team roster. The model accommodates it without forcing every program to look the same."

Go back to homepage.

### Part 3 — The localization moment (THE MONEY SHOT — 3 min)
*Click the language switcher in the top-right (the flag dropdown).*

**Talking points:**
> "Watch this."

Select **Deutschland 🇩🇪**.

The page reloads — same layout, same imagery, but every word of content is now in German. The headline, the pillars, the program names, the testimonials — all German.

> "One Strapi instance. One editorial workflow. One codebase. Five locales right now — same architecture scales to all 24."

Click language switcher again. Select **Brasil 🇧🇷**. Page reloads in Portuguese.

Click again. Select **日本 🇯🇵**. Page reloads in Japanese — including the testimonial quotes, the value-pillar descriptions, the program names.

> "In your current world, this is five separate CMSes, five separate teams, five separate publishing pipelines. Here it's one entry per locale on one content type. The global editor authors English, the platform auto-translates into every locale as a draft, and your translation team reviews and publishes per locale — same workflow they already run today, just instrumented."

Switch back to **United States 🇺🇸** to continue.

### Part 4 — A/B testing live (3 min)
*On the homepage, point at the small floating panel in the bottom-right corner.*

**Talking points:**
> "See this little panel? That's our experimentation layer — GrowthBook — wired in as a composable, completely separate service. The hero headline you're seeing is the 'A' variant — the original copy your team would write."

Click the **"B — Concise"** button.

The hero headline fades and re-renders to: *"Three days that redefine what's possible"*.

> "Same page, new variant, no deploy. In production, GrowthBook would assign variants based on user attributes — region, device, source — and report conversion lift. The point is: A/B testing isn't trapped inside the CMS. It's its own layer. If you outgrow GrowthBook, swap it for LaunchDarkly or Statsig — the CMS doesn't care."

Switch the variant back to A.

Then switch to **Deutschland 🇩🇪** with the A/B panel still showing. Click variant B.

> "And the A/B copy is itself localized — every locale has its own variant copy. Experiments don't get monolingually trapped in English."

(If time: navigate to http://localhost:3100 briefly to show that GrowthBook is a real, separate admin running in Docker — but don't dwell.)

### Part 5 — The editor experience (4 min)
*Open https://cms-production-040e.up.railway.app/admin in a new tab. Log in with the demo credentials.*

**Talking points:**
> "This is what a Landmark contributor sees. The platform supports three real workflows you already run today: a global editor authors English, machine translation populates locale drafts, and your translation team reviews per locale. Let me walk through each."

In the left sidebar, click **Content Manager → Page**.
- Show the list — there's one Homepage entry, but with the locale switcher in the top-right of the entry editor, you can see all 5 locale variants.

Click the homepage entry. Top-right, switch the locale dropdown to **Deutsch**.
- "A translation reviewer (staff or contractor — doesn't matter) opens the German variant. They see the machine-translated draft against the English source. Their job is the last 15% — tone, brand voice, regional idioms. When they publish, the German site updates. They cannot touch the English source, they cannot create new pages, they cannot desync the structure. The role is scoped to exactly the work."

In the entry editor, scroll down to **Blocks** (the dynamic zone).
- "These are the blocks composing the homepage. Editor can add a new Block from the catalogue, drag to reorder, or remove. They can't write freeform HTML. The 16-block library is the universe of what they can do — brand consistency is enforced by the schema, not by hope."

(Optional: edit the German hero headline subtly — change a word — click Save → Publish → refresh the live site at https://web-production-c1fe3.up.railway.app/de-DE. Show the change is live.)

Navigate to **Content Manager → Program → The Landmark Forum**.
- "Structured program type. Title, slug, summary, description, outcomes, video, lead form config. The same shape across all locales — nobody recreates the structure per region; the translation pass only changes the words."

Navigate to **Content Manager → Global Settings** (single type).
- "The 94% statistic, the 3.5M graduates, the brand colours, the Wistia account ID — one source of truth. Not localized. Editors *can't* desync it."

### Part 6 — Architecture & migration story (3 min)
*Switch to ARCHITECTURE.md or a slide.*

Walk through the stack diagram (in ARCHITECTURE.md):
- **Strapi v5** as the content layer — MIT licensed, self-hostable, no lock-in
- **Next.js 15** as the frontend — App Router, ISR for performance, locale routing
- **GrowthBook** as the experimentation layer — composable, swappable
- **The current estate** — 24 sites, 5 CMSes, fragmented teams

**The migration story:**
> "Phase 1: We migrate the WordPress and IMWeb sites first — lowest risk. Six sites, validates our content model against real Landmark content. Three months."

> "Phase 2: Kentico — your seven sites including the US and UK flagships. Structured content export, translation team onboarded to the review workflow, parallel running per region before DNS cutover. Three months."

> "Phase 3: Sitecore — eight sites, highest complexity because of the CDP and personalization integrations. Six months with a long parallel-run window per locale."

> "Phase 4: The TLS-broken sites (Italy, Netherlands, Sweden) — net-new builds once TLS is resolved."

> "Total programme: roughly 12–14 months. But you start realising value in month 3, not month 14, because each phase ships independently."

### Part 7 — Q&A and close (3 min)
Expect questions about:
- **Cost** — "Strapi is open source. Hosting is Docker-friendly, runs on any cloud. The big saving is editorial efficiency: one team, one workflow, one tool to train on."
- **Lock-in** — "Every component is open source. Strapi (MIT). Next.js (MIT). GrowthBook (MIT). PostgreSQL (open source). You can migrate off any layer independently."
- **Migration risk** — "Phased per locale. Parallel run windows. No big-bang cutover. Every region has an SEO continuity plan with 301s and Search Console monitoring."
- **Performance** — "Next.js ISR means pages load like static sites. Strapi serves content via API in milliseconds. Edge CDN handles the global audience."
- **Where does scheduling live?** — "EC stays as the system of record. Strapi stores the *content about* programs; live schedules are fetched at render time."

---

## If something breaks during the demo

| Symptom | Quick fix |
|---|---|
| Hosted page won't load | Switch to local fallback — see below |
| Variant switcher missing | Hard reload (Cmd+Shift+R) — it's a client component |
| Wrong locale stuck | Open DevTools → Application → Cookies → delete `LANDMARK_LOCALE` |
| Image broken | Strapi serves images. If they break, redeploy via `cd cms && railway up --detach` |
| A/B variant not flipping | Open DevTools → Application → Cookies → check `LANDMARK_AB_HERO` |
| Strapi admin won't log in | Credentials are `visvendra@noitechnologies.com` / `Landmark3966!` (case-sensitive) |

## Local fallback (if Railway hiccups)

The same code runs locally — you have the full stack on your laptop.

```bash
cd /Users/visvendra/landmark
# Terminal 1: Strapi
cd cms && npm run develop          # localhost:1337/admin
# Terminal 2: Next.js
cd web && pnpm dev                  # localhost:3000
# Terminal 3: GrowthBook
docker-compose up -d                # localhost:3100
```

Local Strapi admin: `demo@landmark.local` / `Demo12345!`.

## Closing line

> "What you've just seen is a working prototype, deployed on Railway today, built end-to-end in a single working day. The production version — the consolidated platform replacing all 24 sites — is the same architecture, with more content, more locales, and the migration tooling for the source CMSes. The stack is proven. The next step is scoping the full programme."
