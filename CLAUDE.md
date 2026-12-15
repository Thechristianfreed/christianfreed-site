# christianfreed.com

Christian Freed's personal site: a showcase of the automation and AI tools he has built, and the skills behind them. BRIEF.md is the full plan. Read it before changing anything.

## What this site is, and isn't
- It is a **portfolio showcase, not a resume.** A separate resume exists. Never add job titles, employment dates, past employers, job-history entries, certification lists, or "open to roles" lines.
- **Don't name any employer.** The site and portfolio say "an elevator equipment manufacturer". Keep it that way (see the redaction rule below).
- **This repo will be public.** Every committed file, these notes included, must pass the redaction rule. Specific names to avoid (people, projects, products, the employer) live only in private/REDACTION_NOTES.md, which git ignores. Read it before writing copy or cleaning a screenshot, and never copy a name from it into a committed file.
- **Business work comes first; side projects come second.**
- **Light on numbers.** One headline result per case. Every dollar figure links to the portfolio (portfolio/index.html, and later its PDF) for its basis.

## Look
- White background, near-black ink #15171A, and cobalt #2A54D6 as the one accent. Coral #FF6F59, amber #C98A00 and violet #7A5CF0 are for illustration accents only.
- Fonts: Anton for the name and big numbers; Inter Tight and Inter for text.
- **No green, especially "techy" green.** (portfolio/index.html uses a teal palette; that's the old PDF styling, not the site's.)
- No icon clip-art. Every card gets a scrapbook scene (img/scenes/), a Gemini illustration (img/gemini/) or a real, sanitized screenshot (img/real/), never presented as anything other than what it is.
- **Scrapbook scenes (Christian's pick, Dec 14):** the Rubber Necker look. Photo cutouts with an off-white paper border and a drop shadow, Christian's real head (from the Rubber Necker cast) on AI-generated figures, and cut-paper bursts and sparkles in amber, coral, cobalt and violet, on a warm paper background. Each scene shows Christian doing the work the tool takes over. Gemini drew only stand-in figures and props; his head is put on locally. Alt text says it is a collage. Quote automation is done: frantic with a wheelbarrow of paper, then "Christian Freed's Quote-O-Matic" printing a Completed Estimate, then Christian in a sharp suit with the estimate and a "#2 Automator" mug (#2 on purpose: Christian says Dan the Automator is #1; he dropped "World's" because it was hard to read). Order QA is done too: Christian peering through a magnifying glass on an absurdly long handle, covered in sticky notes, then "Freed's Double-Check-O-Matic" (the sign says "Freed's", not "Christian Freed's") printing an Order Checked sheet with two little **red** flags on its mismatches (Christian asked for red flags rather than coral tabs), then Christian relaxed with the sheet and a thumbs up. **Heads big and a bit silly** (Christian, Dec 14): about 1.7–1.8x the stand-in's head, chin on the stand-in's chin, upright, never sunk into the shoulders. The lettering is set in the site's own fonts by private/tools/scenes/lettering.py rather than drawn by the image model. Roll the look out to the other tools. Sources and scripts: private/avatar/ and private/tools/scenes/.
- **Animated scenes (Christian, Dec 14):** the quote automation and order QA scenes are animated on the homepage cards and their case page heroes. **No celebrating early** (Christian): the right-hand figure waits empty-handed and straight-faced (a separate Gemini waiting pose) and switches to the smiling, celebrating pose only after the machine has put out its result. The still and the reduced-motion frame show the celebrating pose. The intro plays once when it scrolls into view (wheelbarrow bouncing and its wheel turning, papers flying into the funnel, the funnel churning and pulling them in, the estimate printing), then small idle loops. It pauses off screen, and its button pauses it; pressing play again starts it over from the beginning (Christian's request). With reduced motion it shows the still final frame. The layers are in img/scenes/quote-automation/: private/tools/scenes/layers.py cuts them (hopper.py splits the funnel from its papers), page.py writes the markup, CSS and JS between marker comments in both pages, assets/site.css and assets/site.js, and record.py makes a preview GIF. Order QA works the same way: compose3.py builds its still and layers (img/scenes/order-qa/), and page3.py writes its markup and its dc- prefixed CSS (between scene-dc markers); the JS is shared from page.py. Edit page.py or page3.py and re-run them rather than hand-editing those blocks.
- **Cutouts for the next scenes:** Gemini's own transparent-background PNGs work (used for every order QA figure and prop, and the Quote-O-Matic waiting pose); no cutting needed. private/tools/scenes/cut.py is the fallback.

## Content rules from Christian (all binding)
- **Job History Search:** built with an engineer who was the end-user collaborator. Call him "an engineer" (Christian has OK'd using his first name, which is in private/REDACTION_NOTES.md). Never his last name. The "about 30 hours a week freed, about $85K a year" estimate is approved for this case only. The portfolio's $880K–$990K headline total does not include it.
- **Commercial solar electrical bid:** include it under business work, but never show the project's name, the developer, any contact, or any dollar figures or quantities.
- **Excel output tracker:** show it as an advanced-Excel showcase (img/tracker.jpg, sample data only). Never show its real numbers or the old "117%" figure.
- **Coloring Keepsake:** every cover may be shown except the competition-team sample (named in private/REDACTION_NOTES.md).
- **Sophie's Loafies:** use img/loafies.jpg, the logo Christian provided.
- **Rubber Necker:** screenshots are fine.
- **Photo-to-coloring-page converter:** the thumbnail runs a drawing (not a photo) through the line-art model and shows its raw output, without the app's own cleanup. Say so if it's described.
- **Redaction (Christian, Dec 14):** never show the employer's business name, its proprietary product names (the controller product line and its variants), end-customer or contractor names, job or building names, addresses, the employer's own part numbers or business-unit codes, in screenshots, charts, alt text or copy. Job numbers show only their last four digits (XX1204). Use placeholders (Customer A, Project 1, Client X, "Product Configurator", XX-XXX-XXX for the employer's part numbers; outside manufacturers' part numbers can stay) and generic controller types (Hydro, AC Vector, AC Vector Gearless, MRL). The exact names to look for are in private/REDACTION_NOTES.md. Outside vendors' names (Tacton, DocuWare, TKE/Dover and Maxton valves, ASME) can stay.
- **Never show:** two internal work files and three side projects, listed in private/REDACTION_NOTES.md.
- **Son of a Gun:** open question 2. Leave it out until Christian answers.

## Files
| Path | What it is |
|---|---|
| index.html, img/*.jpg | The current one-page preview and its thumbnails. Rebuild from here. |
| portfolio/index.html | The automation portfolio: the source for all case-study text and figures. |
| BRIEF.md | The rebuild plan, the Gemini prompts, the audit fixes and the open questions. |
| img/real/ | Real screenshots that are **clean and safe to publish**. Redacted Dec 14: every customer, job, contractor and product name is a placeholder. The unredacted originals are in private/originals/img-real/ and the script that cleaned them is private/tools/redact_screenshots.py. |
| img/gemini/ | The nine Gemini illustrations (G1–G9 file names in BRIEF.md). Being replaced by scrapbook scenes, one tool at a time. |
| img/scenes/ | Scrapbook scenes, 1920×1080 progressive JPEG, built by private/tools/scenes/compose2.py (the still). img/scenes/quote-automation/ and img/scenes/order-qa/ hold the animated scenes' WebP layers (layers.py + page.py, compose3.py + page3.py). |
| data/jhs-trend-by-controller-version.json | Real monthly counts from Job History Search, to draw a trend chart in the site's own style. |
| data/output-tracker-sample-data.xlsx | The output tracker with sample data (fake reps, jobs and prices). |
| private/ | Real work documents with customer data. **Never commit, never publish, never copy into img/ as-is.** See private/REDACTION_NOTES.md. |

### img/real/ contents
- jhs-01-explore.jpg: value counts for one field, then the matching cars
- jhs-02-build-search.jpg: "Hydro **and** TKE/Dover valve", 9 cars, "Have we done this before? Yes". This is the hero shot for the Job History Search page.
- jhs-04-engineering-grid.jpg, jhs-05-engineering-car-data.jpg: the engineering grid
- jhs-06-job-panel.jpg, jhs-07-job-panel-car-data.jpg: one job's side panel
- jhs-08-parts-search.jpg: search by part number, then every job that used the part
- tacton-01-global-step.jpg, tacton-02-manage-cars.jpg: the CPQ configuration the request-to-quote agent fills in (case 1)
- tacton-03-configuration-result.jpg: the configured result, the order lines the agent produces (case 1)

All are 1280–1422 px wide. Show them inside a simple browser-style frame, and don't upscale them.

## Status at handoff (Dec 14, 2026)
- Captured: Job History Search (above), Tacton (above), and the full case 1 paper trail in private/case1 (31-page spec → filled RFQ → evidence table → 7-page estimate).
- Coming later from Christian: order QA app screenshots and user guide, and the CPQ field explorer HTML (they go in private/case2/), plus the rfq-anonymizer repo zip, with its synthetic before/after image and sample output (into private/rfq-anonymizer/).
- Done: the nine Gemini images (img/gemini/), and two animated scrapbook scenes, quote automation and order QA (img/scenes/), on the homepage and their case pages.

## Open questions for Christian
Ask these when they block the work, not all at once.
1. Solar bid outcome, in words rather than numbers.
2. Son of a Gun: keep it, replace it, or leave it off?
3. "Book a walkthrough": a booking page, or an email link?
4. OK to regenerate the downloadable portfolio PDF, now that it includes Job History Search?
5. **Settled, not a question.** Christian built these tools himself, and there is no manager or approval step. The earlier "manager OK" note was invented by a previous AI session. The img/real/ screenshots go on the case pages and the live site.
6. **Settled: yes.** Show "about 30 hours a week freed" for Job History Search, marked as an estimate.
7. **Hosting: GitHub Pages + christianfreed.com at GoDaddy (Christian, Dec 15).** Prep done: the `CNAME` file is in the repo, and christianfreed.com is a verified Pages domain on Christian's GitHub account (its `_github-pages-challenge-…` TXT record is at GoDaddy; leave it there). **Christian approved (Dec 15): do all of these once all five scene branches (genie, power reports, Job History Search, data anonymizer, and the hero painter-and-crane motif; Christian, Dec 15) are merged into `main`, and make the repo public rather than paying for GitHub Pro.** (a) make the repo public; (b) Settings → Pages → deploy from `main`, root, custom domain christianfreed.com; (c) at GoDaddy, replace the parked `A @` record with four `A @` records 185.199.108.153, 185.199.109.153, 185.199.110.153, 185.199.111.153 (optionally the four `AAAA` 2606:50c0:8000::153 to 8003::153) and change `CNAME www` to `thechristianfreed.github.io.`; leave NS, SOA, `_domainconnect` and `_dmarc` alone; (d) once GitHub shows the DNS check passing, tick Enforce HTTPS.
8. **Settled: redact.** Christian decided (Dec 14) that business names, end-customer names, job and building names, addresses and proprietary product names come out. Done for img/real/; see the content rule on redaction above.

## Working rules
- Static site: plain HTML/CSS/JS, one page per case under /work/, no framework unless asked.
- Check every page at 390 px and 1440 px wide, light and dark, in a real browser, before calling it done.
- Don't turn on GitHub Pages, make the repo public, or change DNS until Christian says so.
- Don't invent approval steps (a manager, a sign-off, a "quick OK") for showing Christian's own work. Everything outside private/ is his to publish.
