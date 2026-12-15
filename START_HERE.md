# Start here

## 1. Put the folder somewhere permanent
Unzip so you have a folder named `christianfreed-site`, for example in Documents. This folder becomes the site's git repo.

## 2. Run the Gemini batch (any time; Claude Code can start without the images)
Open GEMINI_PROMPTS.md and run the nine prompts as one batch. Save each image into `img/gemini/` under the file name in its heading, for example `img/gemini/origin-desk.png`.

## 3. Optional: add the anonymizer
In claude.ai, open the Nov 3 chat about the data anonymization tool and download the rfq-anonymizer zip. Unzip it into `private/rfq-anonymizer/`. Its `docs/before_after.png` and `docs/sample_output/` hold synthetic data only, so they can become the case 5 visuals.

## 4. Start Claude Code in the folder
In File Explorer, open the `christianfreed-site` folder, click the address bar, type `cmd` and press Enter. In the window that opens, type `claude` and press Enter.

Claude Code reads CLAUDE.md on its own. It holds every rule we've agreed on: not a resume, no employer, customer, project or product names, no green, and the rest. Then paste this:

```text
Read CLAUDE.md and BRIEF.md, then rebuild christianfreed.com from this folder as BRIEF.md describes. First run git init on a main branch and confirm private/ is ignored before the first commit; nothing in private/ may ever be committed. If the GitHub CLI (gh) is installed and signed in, create a private GitHub repo named christianfreed-site and push to it; if not, tell me and keep everything local. Then show me the page plan (homepage sections and the /work/ case pages) before you build. Use img/real/ screenshots on the case pages and img/gemini/ art for cards and heroes; where a Gemini image isn't there yet, leave a clearly marked placeholder. Ask me the open questions in CLAUDE.md as they come up. Preview the site locally and check every page at 390 px and 1440 px, light and dark. Don't turn on GitHub Pages, make the repo public, or change DNS until I say so.
```

## 5. Tomorrow at work
Capture the order QA app (results screen, OCR review screen) and grab its user guide and the CPQ field explorer HTML. Bring them home and drop them in `private/case2/`, then tell Claude Code: "New case 2 material is in private/case2. Sanitize it and add it to the order QA page."

## 6. Launch day (when you say so)
BRIEF.md's "Handoff to Claude Code" section has the GitHub Pages and GoDaddy DNS steps. Claude Code can walk you through them.
