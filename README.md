# Supernova: Big ideas, broken down

A self-contained learning app: about 19,000 cards in 130 subjects, 16 connected mind maps with checks before you move on, interactive explainers, timelines, guided projects, a Code Lab and mastery tests. Everything runs locally in your browser; progress is saved on your own computer.

## Run it on localhost

You need Python 3 (already on most Macs; on Windows install it from python.org and tick "Add to PATH").

1. Get the files, either:
   - **Git:** `git clone https://github.com/NoahReal/SuperNova.git`
   - **No Git:** on GitHub, click **Code → Download ZIP**, then unzip it.
2. Start it:
   - **Mac:** double-click `start-mac.command` (the first time, right-click it and choose **Open** if macOS warns you).
   - **Windows:** double-click `start-windows.bat`.
   - **Linux:** run `./start-linux.sh`.
   - **Any computer with Python:** open a terminal in this folder and run `python3 -m http.server 8000`.
3. Open **http://localhost:8000**. Keep the terminal window open while you use the app; close it to stop.

The app has to be served like this rather than opened by double-clicking `index.html`, because browsers block pages opened from disk from loading their data files.

### Keeping your progress

Progress is stored in your browser for `http://localhost:8000`. Use the same browser and the same port each time and it will be there.

To move it to another computer, or to protect it if browser data is cleared, open **Profile → Back up your progress → Save backup file**. On the other computer, use **Restore from file**.

### Updating

If you used Git: `git pull` in this folder, then start it again. Otherwise download the ZIP again.

## How it is organised

- **Home** shows your next step: the next idea to learn in your focus map, ideas and cards due for review, and your overall progress.
- **Learn** (the maps) is the backbone: 16 maps of 274 ideas, each built on the ones before it. For every idea: read why it matters at three levels, try the interactive picture, practise its cards, then pass a check that includes explaining it in your own words. Passing unlocks the next ideas; passing again a day later masters it; mastered ideas return at 3, 7, 16, 35, 90 and 180 days. A failed check reopens after 10 minutes.
- **Review** takes you to whatever is due: ideas to confirm or review first, then cards.
- **Explore** holds all 130 subjects, decks, timelines and games. Whole decks appear as practice sets inside the idea they belong to.
- **Profile** shows "Is it working?": ideas mastered, first-try pass rate and how many reviews you pass.
- **Subjects** (130) hold the cards, decks, timelines, guided projects, applied tasks, Code Lab and mastery tests. Every card that belongs to a map idea links back to it.

## What's in the folder

| Path | What it is |
|---|---|
| `index.html` | The whole app (built from `source/`) |
| `data.json` | All subjects, decks and cards |
| `media-map.json` | Which picture belongs to which card, with credits |
| `*.json.gz` | Compressed copies the app loads first (about 5 times smaller) |
| `sp/*.webp` | Photo sprite sheets (8 × 12 grids of 480 × 320 images) |
| `flags.json`, `map.json`, `regions.json`, `cities-1m.json`, `teams.json` | Flags, map shapes, city decks and team data |
| `start-*` | One-click local server scripts |
| `source/` | The editable source layers and `build.py` |
| `tests/run_tests.py` | Automated checks: every page, every mind map, every explainer, progress saving |

## Editing the app

`index.html` is generated. Edit files in `source/`, then rebuild:

```
cd source
python3 build.py
```

That writes a new `index.html` in the main folder (the build order is listed, with comments, at the top of `build.py`). Then run the checks:

```
pip install playwright && python3 -m playwright install chromium
python3 tests/run_tests.py
```

They also run automatically on GitHub after every push (the Actions tab). Key source files:

- `mm_*.js`: the 16 mind maps (ideas, levels, checks, links between maps)
- `mindmap.js`: the map view, idea pages, gated checks and the "How it all connects" page
- `viz.js`, `viz2.js`: interactive explainers and labelled diagrams
- `timeline.js`: subject timelines
- `projects.js`, `tasks.js`, `passkit.js`: guided projects, applied tasks, mastery tests and the Code Lab
- `topicart.js`: generated visuals for cards without a photo
- `famkit.js`: colours and icons for each subject family
- `spine.js`: cards attached to map ideas, deeper ideas built from decks, spaced review, the home page's next step
- `guide.js`: the how-it-works guide and the one-line explanation at the top of each page
- `backup.js`, `persist.js`: progress backup files and keeping every feature's progress across reloads

## Credits

Photos come from Wikimedia Commons; each picture's source is listed in `media-map.json` and shown on the card.

## Going further

- **AI tutor.** Ask questions on any idea, get feedback on written explanations, and fresh practice questions. Inside Claude it works with no setup. On localhost, paste an Anthropic API key in Profile → AI tutor (it stays in your browser).
- **Smarter scheduling.** Cards and ideas are scheduled with FSRS-4.5 (90% target recall). A failed check points to the earlier idea that is probably the gap.
- **Placement test.** On any map, a 5-minute adaptive test finds where you already are, so you skip what you know (confirmed with a check the next day).
- **Course plans.** Pick a map or subject and a date; Today shows how many ideas a day keep you on track.
- **Apply it.** Real-world briefs on key ideas, with a model answer and optional tutor feedback.
- **Make your own maps.** Write ideas, prerequisites and check questions without code; share them as files.
- **Install and offline.** Install as an app from Profile; it keeps working offline once loaded.
- **GitHub sync and reports.** With a GitHub token (gist permission), save and load progress through a private gist. Problem reports can be sent as issues on this repo.
- **Pilot study.** Learners with a participant code get a daily log and a results file to send back.

## How it is organised

- **Home** shows today's session and two or three focus areas you choose. A session is: reviews answered from memory, any ideas due to be confirmed, one new idea, then done.
- **Checks ask you to type answers from memory**; choices appear only if you ask for them. Clear answers are graded automatically; unclear ones you judge yourself after seeing the answer.
- Everything else lives in the **Library**.
- **Learn** opens the 17 maps (each idea with checks). **Review** brings back whatever is due. **Library** holds every subject, deck, game and tool. **Profile** has settings, backups and stats.

## Religious Studies

A full track (Library, or the Religious Studies focus card): 12 religions in depth (history, beliefs, practice, holy days, sites), 27 scripture lists to learn in order (every book of the Bible, the Tanakh, all 114 surahs, the Vedas, Pali Canon, Sikh Gurus, Twelve Imams and more) with a drill that keeps asking until each list is complete and a full-recital test, denomination trees with the year and reason for every split, a timeline of 129 events (Edict of Milan to today), 407 figures, and every text with its genre, author, first audience and how it was meant to be read. A 44-idea map with checks ties it together, plus 1,071 flashcards.

## Great books

Literature and philosophy now include the major stories and works to know, each with form, first audience and context, with freely licensed photos of manuscripts and early editions where available.
