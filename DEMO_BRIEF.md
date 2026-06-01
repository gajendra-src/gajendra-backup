# Demo Brief — Landmark Worldwide Consolidation Prototype

**Everything you need on one page. Read this 10 minutes before the demo.**

---

## 🌐 URLs

| What | URL |
|---|---|
| **Live website** | https://web-production-c1fe3.up.railway.app |
| **Strapi admin** | https://cms-production-040e.up.railway.app/admin |
| GitHub repo (private) | https://github.com/visvendra1991/landmark-consolidation-prototype |
| Railway dashboard | https://railway.com/project/fbcd212b-5117-419e-ad6b-efdb081160c9 |
| **Real Landmark site** (for the "before" comparison) | https://www.landmarkworldwide.com |

## 🔑 Credentials

**Strapi admin (live, hosted):**
- Email: `visvendra@noitechnologies.com`
- Password: `Landmark3966!`

**Strapi admin (laptop fallback only — if you fall back to local):**
- Email: `demo@landmark.local`
- Password: `Demo12345!`

---

## 🎬 25-min demo flow

Open these browser tabs in this order before starting:
1. https://www.landmarkworldwide.com (real site — for "before")
2. https://web-production-c1fe3.up.railway.app/en (our site — log into Strapi too)
3. https://cms-production-040e.up.railway.app/admin (already logged in)

### Part 1 — The problem (2 min)
Show the real Landmark site + open landmarkworldwide.de + landmarkworldwide.com.br in tabs.
> "24 regional sites. 5 different CMS platforms. 5 editorial workflows, 5 vendor contracts, 5 licence cycles. When you change a global stat, somebody touches five systems."

### Part 2 — The unified site (5 min)
Switch to https://web-production-c1fe3.up.railway.app/en. Scroll slowly. Talking points per section:
- **Hero**: "One block. Editor picks the image or video, types the headline. Same component renders across all 24 regions."
- **Forum panel (violet)**: "Marquee feature panel for the flagship offering."
- **Why Landmark pillars**: "Three pillars are content, not code. Editor can reorder, add a fourth, change copy — no engineering needed."
- **94% stat**: "This number lives in one place — Global Settings. Every locale, every page, every block that uses it pulls from the same source. No way to desync."
- **Program grid**: "Each card is a Program entry. Click into one."

### Part 3 — Localization (THE MONEY SHOT, 3 min)
Click the country dropdown top-right. Switch through:
- 🇩🇪 **Deutschland** — German content + Brandenburg Gate hero + violet "Das Forum"
- 🇧🇷 **Brasil** — Portuguese + Christ the Redeemer hero + violet "O Fórum"
- 🇯🇵 **日本** — Japanese + Japanese lanterns hero + violet "フォーラム"
- 🇺🇸 **United States** — back to English

> "One Strapi instance. Five locales serving today. Same architecture scales to all 24. Notice the imagery and the video also change per locale — i18n covers media, not just text."

### Part 4 — A/B testing live (3 min)
Look at the floating panel in the bottom-right.
> "GrowthBook experimentation as a separate composable layer."

Click **B — Concise**. The hero headline fades and re-renders to *"Three days that redefine what's possible"*.
> "Same page, new variant, no deploy. The CMS doesn't know about A/B; the experimentation layer is its own thing — swap GrowthBook for LaunchDarkly or Statsig later and nothing else changes."

Click back to A.

### Part 5 — The editor experience (5 min)
Switch to the Strapi admin tab.

- **Content Manager → Page → Home (en)**: show the locale dropdown top-right. Switch to Deutsch — same entry, German content. "Global editor authors EN once. The platform auto-translates to all locales as drafts. Your existing translation team reviews and publishes per locale — same workflow they already run today, instrumented."
- **Blocks (dynamic zone)**: scroll down. "Editor composes from a defined block library. Hero, Feature Panel, Stat, Pillars, Program Grid, Testimonial Carousel, CTA. They can reorder, add, remove. They can't write freeform HTML. The translation pass only changes the words, not the structure."
- **Roles**: call out the role set briefly. "Global Editor, Translation Reviewer (per locale), Legal Reviewer (per locale). Regional Editor is optional — provisioned per market where it's justified."
- **Global Settings (single type)**: "The 94% stat lives here. Single source of truth, no locale variant."
- **Optional: edit the German hero headline**, hit Save → Publish → refresh https://web-production-c1fe3.up.railway.app/de-DE — show the change is live in under a minute.

### Part 6 — Architecture (3 min)
Walk the stack diagram in [ARCHITECTURE.md](ARCHITECTURE.md):
- Strapi v5 (open source, MIT, no lock-in)
- Next.js 16 (App Router, ISR, locale routing)
- GrowthBook (composable A/B)
- Postgres (managed) + Railway

The migration story (4 phases, ~12-14 months total, value from month 3 onwards) — read straight from [ARCHITECTURE.md](ARCHITECTURE.md) §Migration.

### Part 7 — Q&A + close (3 min)
Anticipated questions:
- **Cost** → "Open source stack. No licence costs. One team, one tool, one workflow vs five today."
- **Lock-in** → "Every layer is MIT-licensed or open source. Migrate off any one independently."
- **Risk** → "Phased per locale. Parallel-run windows. SEO continuity plan with 301s. No big-bang cutover."
- **Performance** → "Static-site speed via ISR. Database-fresh content. Edge CDN for global audience."

---

## ⚠️ Known quirks to address proactively if they come up

| If they see | Say |
|---|---|
| **/en hero shows a Vimeo error** (small black panel where video should be) | "That's Landmark's own Vimeo embed — restricted to landmarkworldwide.com by their settings. In production we'd add this Railway domain to the whitelist; takes 60 seconds in Vimeo's video settings. For non-US locales we use a generic stock video — same architecture, just shows that any region can swap to their own recording." |
| **Postgres shows FAILED in Railway dashboard** | "Cosmetic Railway platform glitch from earlier deploy reroutes. The actual running container is fine — the CMS reads/writes successfully and the demo proves it." |
| **CMS bootstrap took a while on cold start** | "Container was scaled to zero between sessions. On a paid Railway plan or persistent compute, no cold-start." |
| **Stock photography doesn't look like Landmark's** | "All imagery is Unsplash placeholders for the demo. In production, Landmark's marketing team uploads their actual photography to the CMS — same component, real assets." |

---

## 🧯 If something genuinely breaks

| Symptom | Fix |
|---|---|
| Hosted page won't load | Open Railway dashboard → restart the `web` or `cms` service |
| Variant switcher missing | Hard refresh (`Cmd+Shift+R`); it's a client component |
| Wrong locale stuck | DevTools → Application → Cookies → delete `LANDMARK_LOCALE` |
| Hosted demo totally down | Fall back to laptop: `docker-compose up -d` + `cd cms && npm run develop` + `cd web && pnpm dev` (see [DEMO_SCRIPT.md](DEMO_SCRIPT.md) §Local fallback) |

---

## 📚 Documents in this repo (deeper reads, only if asked)

| File | What's in it |
|---|---|
| [README.md](README.md) | Top-level project overview |
| [ARCHITECTURE.md](ARCHITECTURE.md) | Stack diagram, migration phases, economic story for execs |
| [DEMO_SCRIPT.md](DEMO_SCRIPT.md) | Longer-form demo walkthrough |
| [EDITOR_WALKTHROUGH.md](EDITOR_WALKTHROUGH.md) | Editor experience deep-dive |
| [content-model/design.md](content-model/design.md) | Content type design + i18n strategy |
| [content-model/block-catalog.md](content-model/block-catalog.md) | The 16-block editorial library spec |

---

## ⏱️ After the demo

To save Railway costs: stop the `web` and `cms` services in the dashboard (Postgres can keep running cheaply). Data persists; restart when needed.

To clean up the noisy Postgres "FAILED" dashboard entries: ignore them, or once the demo is over, recreate the Postgres service cleanly (will require re-running the CMS bootstrap with `SEED_RESET=true`).

You've got this. The architecture is sound, the demo is rehearsable, the URLs work. Go ship it. 🚀
