# Drop — HTML + JavaScript

Extract the whole ZIP, then open **index.html** in a modern browser. Keep its folders alongside it. No build step, account, API key, installation or backend is needed. The quiz works offline; external source links need internet.

## Play

- Select English, Italian, Spanish or Portuguese.
- Choose 5, 10 or all available questions. Both questions and answer positions are randomized, with no repeated record within a round.
- Each question has four choices. Answers lock immediately; the correct answer and feedback follow.
- Correct answers earn 10 local points. Finished rounds update the local totals; abandoned rounds do not. Practice and card rounds also count.
- Review your answers and retry only the questions you missed.
- The question library includes a searchable playable bank and every original question, with original keys and audit notes. Original keys are explicitly marked as potentially incorrect.
- Keyboard: 1–4 selects an answer; Tab and Enter operate buttons normally.
- Use About → Reset local progress to clear the saved totals. Progress is specific to the browser and location from which you open the app. Moving files or changing hosts may create a separate score history. Restricted storage modes may not retain it.

## Question bank

| Language | Playable | Original archive |
| --- | ---: | ---: |
| English | 104 | 363 |
| Italian | 104 | 363 |
| Spanish | 99 | 362 |
| Portuguese | 11 | 17 |
| Total | 318 | 1,105 |

These are localized records, not 318 distinct concepts: the playable bank represents 107 content families. It includes 125 corrected/rewritten localized records. The remaining 787 original records are preserved for review but withheld from scored play because their wording, answer key, scope or evidence still needs work. No missing translations are silently substituted with another language.

`questions.js` is the playable bank. `archive.js` contains the complete original archive and audit annotations. `audit/corrections_applied.json` records exact before/after changes. The audit HTML and CSV describe the earlier original-content review; the applied-corrections JSON and summary describe this app's subsequent changes. In particular, the Mars question (family 322) is rewritten using evidence of ancient streambeds; its earlier audit classification should not be read as endorsing the old key. The review is not certification, and retained original wording can still be stylistically rough.

To expand the playable bank, revise and verify a record, add it to `questions.js` using the existing schema, and update its matching archive flags and audit trail. Keep IDs, language codes and exactly three distinct distractors. Update the displayed data summary and tests if counts change. There is no runtime dependency on the original databases or Android app.

## Original Monster-card scanner

“Scan a card” opens the scanner. Press “Start camera” or choose an image of a QR code. A valid original card opens one random question in the selected language. Like the supplied Android app, validation searches the payload for `Monster0+[1-5]` (for example `Monster001`); it does not select a fixed question by monster number. This legacy matching rule accepts the pattern inside a longer payload.

Camera scanning needs camera permission and a secure context (HTTPS or localhost). Browser support for camera access from local files varies. Image upload works without camera access and is limited to 20 MB. QR payloads are never followed as URLs, stored or uploaded. All decoding is local using bundled jsQR. Cancelling, hiding the page or switching away releases camera tracks. An invalid QR is rejected.

`tests/sample-card.png` is a synthetic Monster001 QR for testing, not an original illustrated game card. Local scores are not connected to the retired SmartH2O portal or its rewards.

## Hosting

Upload all files and folders to any static HTTPS host. `index.html` must be at the site's root (or the chosen subdirectory). Relative asset paths support subdirectory hosting. No npm dependencies, CDNs, server-side code, analytics or remote services are needed. Do not upload the Android APK or original backend/server configuration.

Optional local serving, if Python is already installed:

```sh
python -m http.server 8000
```

Then open http://localhost:8000. This is only an optional development convenience.

## Code and validation

- `app.js`: screens, local storage, round transitions, review, archive and scanner UI.
- `engine.js`: randomization, scoring and card matching.
- `scanner.js`: camera/image lifecycle and cancellation cleanup.
- `i18n.js`: all four interface languages; historical audit notes remain English.
- `styles.css`, `assets/`: responsive styling and supplied Drop artwork/fonts.
- `vendor/`: bundled jsQR and its Apache 2.0 license.

With Node.js, run `node tests/test.cjs` to check bank integrity, language coverage, answer uniqueness, scoring, random-round constraints and scanner lifecycle/validation. Browser checks covered a full mixed-result round, answer locking, results, retry, language-change cancellation, archive searching, local-score reset, a 390-pixel mobile layout, and valid/invalid QR-image uploads. A physical phone camera has not been tested in this environment.

Original Drop/SmartH2O logo, characters and fonts are retained from the user-supplied Android sources. Their original ownership remains unchanged. This package does not grant additional rights to those assets. jsQR's license is included in `vendor/jsQR-LICENSE.txt`.
