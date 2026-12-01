# Drop — HTML + JavaScript

Extract the whole ZIP and open **index.html** in a modern browser. Keep the folders alongside it. No build step, account, API key or backend is needed. The quiz works offline; external learning links need internet.

## Play

- Choose English, Italian, Spanish or Portuguese.
- Play 5, 10 or all available questions, with randomized questions and answer positions.
- Each question has four choices. Answers lock after selection, then feedback shows the correct answer.
- Earn 10 points for each correct answer. Completed quiz, practice and card rounds contribute to the local totals.
- Review your answers, retry missed questions, or browse and search the question collection.
- Use keys 1–4 to select an answer, and Tab/Enter to operate buttons.
- Use About → Reset local progress to clear the saved totals. Progress is specific to this browser and file location or website address.

## Questions

| Language | Questions |
| --- | ---: |
| English | 104 |
| Italian | 104 |
| Spanish | 99 |
| Portuguese | 11 |
| Total | 318 |

Each translation counts as a separate question entry. Questions and controls follow the selected language.

## Monster cards

“Scan a card” opens the scanner. Start the camera or choose an image of a QR code. A valid Monster card opens one random question in your selected language. Codes contain the pattern `Monster0+[1-5]`, such as `Monster001`; the monster number does not select a fixed question.

Camera scanning needs permission and HTTPS or localhost. Support from local files varies between browsers. Image upload works without camera access and accepts images up to 20 MB. QR decoding happens on your device; QR links are never opened, stored or uploaded. Cancelling or hiding the page stops the camera.

`tests/sample-card.png` contains a Monster001 QR for trying the scanner. Scores stay in your browser and are not linked to an external reward system.

## Hosting

Upload all files and folders to any static HTTPS host. Keep `index.html` at the root of your chosen directory. Relative asset paths support hosting in a subdirectory. No npm dependencies, CDNs, server-side code or analytics are required.

For optional local serving with Python:

```sh
python -m http.server 8000
```

Open http://localhost:8000.

## Files

- `index.html`, `styles.css`: responsive interface.
- `app.js`: screens, scores, question browser and scanner controls.
- `questions.js`: question bank.
- `i18n.js`: interface text in four languages.
- `engine.js`: randomization, scoring and card matching.
- `scanner.js`: camera and image decoding lifecycle.
- `assets/`: Drop artwork and fonts.
- `vendor/`: bundled jsQR with its Apache 2.0 license.

Run `node tests/test.cjs` with Node.js to check question data, answer uniqueness, scoring, language coverage and scanner behavior. A physical phone camera has not been tested in this environment.

The Drop/SmartH2O logo, characters and fonts belong to their respective owners. This package grants no additional rights to those assets. See `vendor/jsQR-LICENSE.txt` for jsQR licensing.
