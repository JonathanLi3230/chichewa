# Phunzirani Chichewa

A small website for learning Chichewa before a trip to Malawi. It includes:

- The 13 Peace Corps/Malawi pre-departure lessons and 3 dialogues, each with its original recording. The player can slow down, rewind 5 seconds and loop.
- A phrasebook for getting around Blantyre (minibuses, the market, food, visiting homes, health), with search across every phrase on the site.
- Flashcards that bring back the phrases you miss more often, and 10-question quizzes.
- A study plan from December to May, with checkboxes.
- Notes on greetings, handshakes and other customs.
- Offline use: open the site once on your phone and it saves everything, recordings included.

It's plain HTML, CSS and JavaScript, with no build step and no dependencies.

## Put it on GitHub Pages

1. Create a new repository on GitHub, for example `chichewa`.
2. From this folder, run:

   ```bash
   git init
   git add .
   git commit -m "Chichewa learning site"
   git branch -M main
   git remote add origin https://github.com/YOUR-USERNAME/chichewa.git
   git push -u origin main
   ```

3. On GitHub, open the repo's **Settings → Pages**. Under "Build and deployment", choose **Deploy from a branch**, then pick `main` and `/ (root)`, and save.
4. After a minute or two the site is live at `https://YOUR-USERNAME.github.io/chichewa/`.

## Try it on your computer

Browsers block some features on `file://` pages, so run a tiny local server instead:

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000.

## Editing content

All of the words and phrases live in `js/data.js`. Each row is `["English", "Chichewa", "optional note"]`. Add rows, sections or phrasebook categories there; flashcards, quizzes and search pick them up automatically.

To change the trip date used on the home page countdown, edit `TRIP` near the top of `js/app.js`.

**After changing any file**, bump `VERSION` in `sw.js` (for example `chichewa-v2`). Phones that already saved the site will then download the new version.

## Sources and credits

- Lessons, dialogues and recordings: *An Introduction to the Chichewa Language*, Peace Corps/Malawi pre-departure materials (`docs/`). Obvious typos in the booklet are corrected on the site, and each lesson lists what changed.
- The trip phrasebook and culture notes were added separately, drawing on Peace Corps Malawi's "12 words you'll hear in Malawi", chichewadictionary.org and other travel and etiquette sources linked on the site's Go further page.
- Fonts: Bricolage Grotesque and Atkinson Hyperlegible, both under the SIL Open Font License (see `fonts/`).
