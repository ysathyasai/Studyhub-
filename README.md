# StudyHub Web Preview

A React and TypeScript study workspace you can run locally. This repository is
the web prototype, separate from the Flutter StudyHub app. The tools below run
in the browser with sample data or data entered on the current page.

## Run locally

Use Node.js 24. The first dependency install requires access to the npm
registry. No keys or accounts are needed.

```sh
npm ci --ignore-scripts --no-audit --no-fund
npm start
```

Create a production build with `npm run build`. The output is in `build/`.
If you serve that directory on a static host, configure a fallback to
`index.html` for app routes such as `/notes` so deep links and refresh work.
No hosting or service worker is configured in this repository.

## What works

| Route | What to try |
| --- | --- |
| `/dashboard` | Browse the sample overview and follow links to study tools. |
| `/notes` | Search or filter sample notes, open read-only details, or draft and download a UTF-8 text copy. |
| `/flashcards` | Open a sample deck overview or review one card at a time and restart when finished. |
| `/timer` | Start a 25-minute focus session or a 5-minute break; pause, resume or reset. |
| `/schedule` | Add, edit, move or remove page-local events in a weekly view. |
| `/todos` | Add, edit, filter, complete or remove page-local tasks. |
| `/question-bank` | Answer three sample questions and see feedback. |
| `/formulas` and `/templates` | Browse worked formulas and download plain-text study templates. |
| `/document-converter` | Convert a UTF-8 text file to versioned StudyHub JSON and back. No PDF or Word conversion. |
| `/ai-summarizer` | Select original sentences from pasted notes with local text extraction. Not generative AI. |

Drafts, tasks, events and study progress aren't saved to an account or database.
They reset when the relevant page is left or reloaded. Downloaded files stay
where your browser saves them. The preview does not upload files or call AI,
calendar, or student-portal services.

Unfinished routes show a notice rather than importing unavailable integrations.
Older proposals for an AI research assistant, shared study, scheduling sync
and career tooling are design goals, not a list of verified working features.

## Structure and checks

`src/App.tsx` defines the React Router route set. `src/Pages/` contains the
views, `src/data/` the bundled samples, and `src/lib/` the local helpers.
Create React App builds from `src/index.tsx`; unfinished source is kept but
is not part of this entry point.

From the checkout root, run the same source check as CI:

```sh
node --test --test-reporter=tap "tests/*.test.mjs"
```

GitHub Actions also installs from the lockfile without lifecycle scripts and
runs `npm run build`. These checks do not require credentials or live services.

## 🤝 Team Members

| Role                       | Name                                     |
| -------------------------- | ---------------------------------------- |
| **Technical Development**  | Surya, Yekeshwar, Sathya Sai, Saketh            |
| **Presentation & Data Team** | Karthikeya, Katta Tejeshwar, Purna Vikas, Sai Charan |
| **Tool Integration & Build Team** | Eknadh, Sri Krishna                          |
