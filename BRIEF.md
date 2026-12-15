# christianfreed.com rebuild brief

Dec 14, 2026 · Christian

## Purpose and decisions

The site is a showcase of the tools Christian has built and the skills behind them. It is not a resume (a separate resume exists) and not the place for the math (the automation portfolio PDF carries every number and its basis).

- **Build in Claude Code**, in a GitHub repo, as a small multi-page static site deployed to christianfreed.com with GitHub Pages. Start from the current preview's files and design.
- **Keep the look:** white, near-black type, one cobalt accent (#2A54D6), Anton for the name and big numbers, Inter Tight and Inter for text. No green.
- **One visual language:** every work card and case page gets a picture in the same illustration style (Gemini) or a real, sanitized screenshot. No icon clip-art.
- **Light on numbers:** one headline result per case, in the same format everywhere: a number plus a short label. Every dollar figure links to the portfolio PDF for its basis.
- **Business first:** two featured case studies lead, then the other tools, then how Christian works, then side projects.
- **No resume content:** no job titles, dates, past employers or certification lists.

## The homepage story

The page reads as one story: where the work came from, the two best builds, the rest of the toolbox, how Christian works, and what he builds for fun. Seven sections, in this order:

1. **Hero.** The giant name stays, now fully visible. Directly under it, in large type, the value line: "I turn the slow, manual parts of a business into tools people actually use." The role sits beside it at a readable size. Three proof points on one row: 4x quote throughput, 57% faster order checks, 2 hours to under a minute per report. The floating cards become real visuals of the tools, arranged around the name without covering a letter.
2. **Where it started.** Three or four sentences, with one illustration: an estimator buried in 200-page specs and re-keyed data who automated his own desk first, then the departments around him. This replaces the old intro and the About text.
3. **Featured work.** Two large case studies, each a full-width row with a big visual, the problem in one line, the result as one number plus label, status, stack chips and "Read the case study": the AI request-to-quote automation, then the order QA app.
4. **More tools.** Six smaller cards in one grid, all the same shape: visual on top, team, title, one result (number plus label), status pill, link to its page. Power and heat-loss reports, Job History Search, quote request forms, data anonymizer, Excel output tracker, commercial solar bid.
5. **How I work.** Three panels taken from the portfolio: the adoption playbook (six steps, start with the people who'll use it through keep listening after launch), how AI spend stays predictable (model routing, batching, text-first, plain code where no judgment is needed), and a systems map of the 15+ systems the tools connect. This replaces the certification chips.
6. **Side projects.** A compact gallery: image, title, two lines each. House model, Currency, Sac Grocery Prices, coloring-page converter, Coloring Keepsake, Sophie's Loafies logo, Rubber Necker, and Son of a Gun if kept.
7. **Contact.** The yellow band stays, with four actions: email, LinkedIn, download the portfolio (PDF) and book a 20-minute walkthrough.

The navigation becomes: Work, How I work, Side projects, and a "Get in touch" button.

## Case study pages

Each tool gets its own page at a shareable address (for example christianfreed.com/work/quote-automation), replacing the pop-up windows. Every page follows the same template:

1. Title, team served, status pill, and a large visual.
2. The headline result (number plus label) and one sentence of context.
3. The problem, told as the before-state in two or three sentences.
4. How it works: a simple step diagram drawn in HTML, like the pipeline tracks in the portfolio.
5. What was built: four to six bullets.
6. How the team was brought on board: the adoption story.
7. Stack: tool chips.
8. "See the numbers": a link to the matching case in the portfolio PDF.
9. Previous and next case links.

| Page | Headline result | Status | Stack chips |
| --- | --- | --- | --- |
| AI request-to-quote automation | 4x requests processed a day | In daily use | Claude agents, Skills, scheduled tasks, Claude in Chrome, Apps Script, Python, pdfplumber, Selenium, Tacton CPQ, V9/V11 ERP |
| Order QA app | 57% faster order checks | In daily use | Python, SQLite, tkinter, PyMuPDF, Tesseract OCR, Azure Document Intelligence, sql.js, SheetJS |
| Power and heat-loss reports | 2 hrs to under 1 min per report | In daily use | Claude Skills, scheduled tasks, Python, Excel, Docuware |
| Job History Search | About 30 hrs a week freed | In daily use | Python, SQLite, PyInstaller, defusedxml, openpyxl, HTML/JS, Tacton CPQ, Docuware |
| Quote request forms | 0 downstream processes broken | Delivered | Python, ReportLab, pypdf, AcroForm |
| Data anonymizer | 0 leaks across 155 replacements | Built and tested | Python, PyMuPDF, pytest, YAML |
| Excel output tracker | 2,300+ formulas, six linked sheets | In daily use | Excel tables, SUMIFS/COUNTIFS/MAXIFS, data validation, combo charts |
| Commercial solar electrical bid | Outcome pending (see open questions) | Independent project | Estimating, takeoff, prevailing wage, bid forms |

The portfolio PDF stays the source for every figure; the site never shows a dollar amount without a link to its basis.

## Visuals plan

Cards and heroes use Gemini illustrations in one shared style, so the page reads as one designed whole. Case pages add real, sanitized screenshots where they exist, because a hiring manager trusts a real screen over a drawing. Illustrations are never made to look like real screenshots of the tools.

| Where | Visual | Source |
| --- | --- | --- |
| Origin story | An estimator's desk turning into automated tools | Gemini G1 |
| AI request-to-quote | Christian frantic with a wheelbarrow of paper, Christian Freed's Quote-O-Matic printing a Completed Estimate, then Christian in a suit with the estimate and a "#2 Automator" mug | Animated scrapbook scene, layers in img/scenes/quote-automation/ (card, hero; replaces G2; still: img/scenes/quote-automation.jpg); real evidence table with sample rows (page) |
| Order QA app | Christian with a magnifying glass and sticky notes, Freed's Double-Check-O-Matic printing an Order Checked sheet with two red flags, then Christian relaxed with the sheet and a thumbs up | Animated scrapbook scene, layers in img/scenes/order-qa/ (card, hero; replaces G3; still: img/scenes/order-qa.jpg); real app screenshot with a sample order (page) |
| Power and heat-loss reports | Controller cabinet, energy lines, a one-page report, a stopwatch | Gemini G4 (card); real report page for a sample job (page) |
| Job History Search | Paper folders becoming a searchable grid | Gemini G5 (card); real app screenshot with job names blurred (page) |
| Quote request forms | A clean fillable form replacing a patched one | Gemini G6 (card); real blank form (page) |
| Data anonymizer | A document passing through a shield gate | Gemini G7 (card); real before/after from the synthetic demo set (page) |
| Excel output tracker | The dashboard with sample data | Have it (already rendered) |
| Commercial solar bid | Solar field with drawings and a bid binder | Gemini G8 |
| Link preview image | Name plus a collage of the tool art | Gemini G9, composed with type in code |
| Side projects | Existing screenshots and covers | Have them |

Real screenshots of the order QA app, Job History Search and a power report need the work PC, so they're best captured before leaving work or on another workday.

## Gemini image prompts

Nine prompts, one per image, each complete on its own so they can run as one batch. Every prompt ends with the same style description so the set matches. Save each result under the file name shown above its prompt; Claude Code will crop and place them.

```text
G1  origin-desk.jpg
A cluttered estimator's desk seen at a three-quarter angle: tall stacks of thick specification binders, loose printed pages and a calculator on the left half. Toward the right, the papers lift off the desk and fold into tidy floating cobalt panels, small gears and connected blocks, as if the paperwork is turning into software. The change from messy to orderly reads left to right. Editorial illustration with soft, clean 3D depth, like a premium software company's product illustrations. Pure white background. Cobalt blue #2A54D6 as the main color, with coral #FF6F59, amber #C98A00 and violet #7A5CF0 as accents and near-black #15171A for fine details. One soft light from the upper left, gentle shadows, rounded forms, generous empty space around the subject. No words, letters, numbers, logos, brand names or human faces anywhere. No green. 16:9 landscape, 2400 x 1350.

G2  quote-automation.jpg
A left-to-right pipeline: a small envelope, then a very thick specification document with many pages fanning out, then a glowing cobalt conveyor that carries only a few highlighted pages forward, then a neat form with filled fields and amber check marks, ending in a modular configurator made of stacked rounded blocks. One coral flag stands on a single form field to show an item set aside for review. Editorial illustration with soft, clean 3D depth, like a premium software company's product illustrations. Pure white background. Cobalt blue #2A54D6 as the main color, with coral #FF6F59, amber #C98A00 and violet #7A5CF0 as accents and near-black #15171A for fine details. One soft light from the upper left, gentle shadows, rounded forms, generous empty space around the subject. No words, letters, numbers, logos, brand names or human faces anywhere. No green. 16:9 landscape, 2400 x 1350.

G3  order-qa.jpg
Two documents side by side on a light surface: a filled paper order form with checkboxes on the left and a structured data sheet of rows on the right. A large magnifying lens hovers between them. Thin cobalt lines connect matching rows across the two documents; two rows are marked with small coral flags where they don't match. Editorial illustration with soft, clean 3D depth, like a premium software company's product illustrations. Pure white background. Cobalt blue #2A54D6 as the main color, with coral #FF6F59, amber #C98A00 and violet #7A5CF0 as accents and near-black #15171A for fine details. One soft light from the upper left, gentle shadows, rounded forms, generous empty space around the subject. No words, letters, numbers, logos, brand names or human faces anywhere. No green. 16:9 landscape, 2400 x 1350.

G4  power-reports.jpg
An elevator controller cabinet, a tall upright metal enclosure with its door slightly open, on the left. Soft amber energy lines flow out of it into a single clean one-page report on the right showing a simple bar gauge and a thermometer symbol. A small cobalt stopwatch floats near the report with its hand barely moved from the top. Editorial illustration with soft, clean 3D depth, like a premium software company's product illustrations. Pure white background. Cobalt blue #2A54D6 as the main color, with coral #FF6F59, amber #C98A00 and violet #7A5CF0 as accents and near-black #15171A for fine details. One soft light from the upper left, gentle shadows, rounded forms, generous empty space around the subject. No words, letters, numbers, logos, brand names or human faces anywhere. No green. 16:9 landscape, 2400 x 1350.

G5  job-history-search.jpg
On the left, an overflowing metal filing cabinet with paper folders sticking out. The folders stream to the right and become a neat grid of uniform rounded cards, each with a tiny elevator car icon. A large cobalt search bar with a magnifier floats above the grid, and three of the cards glow softly as if found. Editorial illustration with soft, clean 3D depth, like a premium software company's product illustrations. Pure white background. Cobalt blue #2A54D6 as the main color, with coral #FF6F59, amber #C98A00 and violet #7A5CF0 as accents and near-black #15171A for fine details. One soft light from the upper left, gentle shadows, rounded forms, generous empty space around the subject. No words, letters, numbers, logos, brand names or human faces anywhere. No green. 16:9 landscape, 2400 x 1350.

G6  quote-forms.jpg
A clean, modern fillable form on a tablet in the foreground, with tidy rounded fields, checkboxes and one cobalt send button. Behind it, slightly out of focus, a crumpled older paper form held together with tape and sticky notes. Editorial illustration with soft, clean 3D depth, like a premium software company's product illustrations. Pure white background. Cobalt blue #2A54D6 as the main color, with coral #FF6F59, amber #C98A00 and violet #7A5CF0 as accents and near-black #15171A for fine details. One soft light from the upper left, gentle shadows, rounded forms, generous empty space around the subject. No words, letters, numbers, logos, brand names or human faces anywhere. No green. 16:9 landscape, 2400 x 1350.

G7  data-anonymizer.jpg
A document travels on a short track through an arched cobalt shield gate. Before the gate, some lines on the page are highlighted in coral. After the gate, those same lines have become neutral gray placeholder blocks. A small amber key sits apart on its own pedestal, separated from the track by a thin glass wall. Editorial illustration with soft, clean 3D depth, like a premium software company's product illustrations. Pure white background. Cobalt blue #2A54D6 as the main color, with coral #FF6F59, amber #C98A00 and violet #7A5CF0 as accents and near-black #15171A for fine details. One soft light from the upper left, gentle shadows, rounded forms, generous empty space around the subject. No words, letters, numbers, logos, brand names or human faces anywhere. No green. 16:9 landscape, 2400 x 1350.

G8  solar-bid.jpg
An aerial view of neat rows of solar panels across rolling ground in the background. In the foreground, a drafting table with large rolled electrical drawings, one unrolled sheet of simple line schematics, a closed cobalt binder and a calculator. Editorial illustration with soft, clean 3D depth, like a premium software company's product illustrations. Pure white background. Cobalt blue #2A54D6 as the main color, with coral #FF6F59, amber #C98A00 and violet #7A5CF0 as accents and near-black #15171A for fine details. One soft light from the upper left, gentle shadows, rounded forms, generous empty space around the subject. No words, letters, numbers, logos, brand names or human faces anywhere. No green. 16:9 landscape, 2400 x 1350.

G9  share-collage.jpg
A tidy collage of seven small floating rounded tiles at slight angles, each holding a simple object: a form with a check mark, a magnifying lens over two documents, a lightning bolt, a search bar over a grid, a shield, a spreadsheet with a small bar chart, and a solar panel. Leave the left third of the image empty white for a name to be added later. Editorial illustration with soft, clean 3D depth, like a premium software company's product illustrations. Pure white background. Cobalt blue #2A54D6 as the main color, with coral #FF6F59, amber #C98A00 and violet #7A5CF0 as accents and near-black #15171A for fine details. One soft light from the upper left, gentle shadows, rounded forms, generous empty space around the subject. No words, letters, numbers, logos, brand names or human faces anywhere. No green. 16:9 landscape, 2400 x 1350.
```

## How each audit point is answered

Every point from both reviews maps to a change above.

| Audit point | Raised by | Fix |
| --- | --- | --- |
| Hero cards are clip-art icons | Design | Gemini art and real screens in one style (Visuals plan) |
| Cards cover the name and the faded line | Design | Cards arranged around the name; faded line removed |
| Positioning in the smallest type | Design | Value line in large type under the name, role beside it |
| No story arc | Design | Seven-section story starting with "Where it started" |
| All work cards equal | Design | Two featured case studies, then six uniform cards |
| Headline numbers are inconsistent | Design | One number plus a short label on every case |
| Side projects outshine the work | Design | Every work card and case page gets a visual |
| Case studies hidden in pop-ups | Design | A shareable page per case |
| About reads like a resume | Design | Replaced by "How I work" |
| Side-project cards run uneven | Design | Two lines each, uniform cards |
| No basis for the dollar figures | Hiring manager | Each figure links to its case in the portfolio PDF |
| No technology stack | Hiring manager | Stack chips on every card and page |
| Adoption, AI cost and systems missing | Hiring manager | The three "How I work" panels |
| No visible proof | Hiring manager | Real, sanitized screenshots on case pages |
| Status unclear | Hiring manager | Status pill on every card and page |
| Solar bid has no outcome | Hiring manager | Open question 1 |
| Job History Search shows scale, not impact | Hiring manager | Headline becomes about 30 hours a week freed |
| Son of a Gun may put off some employers | Hiring manager | Open question 2 |
| No next step | Hiring manager | Download portfolio and book a walkthrough buttons |

## Open questions for Christian

1. **Solar bid outcome.** How did your bid compare with the real subcontractor's, in words rather than numbers (for example "within a few percent" or "close on labor, high on materials")? Without an outcome, the card is framed as a capability demo.
2. **Son of a Gun.** Keep it, replace it, or leave it off the public site?
3. **Walkthrough booking.** Is there a booking page (Google Calendar appointment page, Calendly), or should "Book a walkthrough" open an email?
4. **Portfolio PDF.** OK to regenerate the downloadable PDF from the current portfolio, which now includes Job History Search?
5. **Real screenshots of work tools.** Settled: Christian built these tools, and there's no approval step. The screenshots go on the site.
6. **Job History Search headline.** Answered: yes, show "about 30 hours a week freed", marked as an estimate.
7. **Hosting.** Still GitHub Pages with the domain at GoDaddy, as decided in November? The repo can stay private until launch day.

## Handoff to Claude Code

Claude Code at home starts from a private GitHub repo holding everything it needs, so nothing has to be uploaded by hand.

| Repo path | What it holds |
| --- | --- |
| `index.html`, `img/` | The current preview site and its images |
| `portfolio/index.html` | The automation portfolio page, the source for case content |
| `BRIEF.md` | This brief, exported |
| `img/gemini/` | Empty: drop the nine Gemini images here, named as in the prompts |
| `img/real/` | Sanitized screenshots of the work tools, once captured |

**Deploy, when ready:** turn on GitHub Pages for the repo (it must be public at that point on a free account), add a `CNAME` file containing christianfreed.com, then in GoDaddy DNS point the bare domain at GitHub Pages (A records 185.199.108.153, 185.199.109.153, 185.199.110.153 and 185.199.111.153) and `www` at thechristianfreed.github.io. Turn on "Enforce HTTPS" once the certificate appears.

**Prompt to paste into Claude Code:**

```text
Rebuild my personal site, christianfreed.com, from the files in this repo. Read BRIEF.md first: it is the full plan (the homepage story, one page per case study, the visuals plan and the fixes from a design audit and a hiring-manager audit). Keep the current look: white background, near-black type, cobalt #2A54D6 as the one accent, Anton for the name and big numbers, Inter Tight and Inter for text, no green. Build a static multi-page site: index.html plus one page per case under /work/. Take case content from portfolio/index.html. The site is a showcase, not a resume: no job titles, dates, past employers or certification lists, and every dollar figure links to the portfolio PDF for its basis. Use the images in img/, img/gemini/ and img/real/. Never present an illustration as a screenshot of a real tool. Check every page at 390 px and 1440 px wide in a browser, light and dark, before calling it done. Don't turn on GitHub Pages or change DNS until I say so.
```
