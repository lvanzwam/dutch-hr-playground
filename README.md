# Dutch HR Playground

Practise Dutch hiring law before it costs you.

A short browser game for HR professionals. In Chapter 1, *The Job Offer*, you hire a candidate from abroad and make the decisions an HR advisor faces: employment conditions, salary requirements for the highly skilled migrant route, work authorisation and tax expectations. You earn coins for correct decisions, lose some for mistakes, and can spend coins on the Legal Advisor.

## Play

Open `index.html` in a browser, or play online at <https://lvanzwam.github.io/dutch-hr-playground/>.

To run locally with a small web server:

```
python3 -m http.server 8000
```

Then open http://localhost:8000.

## Verification

Run `node tests/check.mjs` (Node.js 18+) to check JavaScript syntax, core decision rules, saved-progress handling and local asset presence. Full browser and mobile playthroughs are still required. See [REVIEW.md](REVIEW.md) for audit findings and official sources.

Chapter 01 is playable. Later chapters are planned. Progress is saved in the browser you play in, so it survives a page refresh but does not follow you to another browser or device.

## Disclaimer

This is an educational game with a fictional case and fictional people. It is not legal, tax or immigration advice. Rules, thresholds and tax schemes change; always check the current official sources (for example the IND, the Belastingdienst and wetten.overheid.nl) before acting on a real case.

## Project structure

- `index.html` – page and interface markup
- `js/game.js` – game logic and scenes
- `css/style.css` – styles
- `assets/` – artwork and font
- `licenses/` – licences of third-party components

## Credits

- Game engine: [Phaser](https://phaser.io) 3.90.0 (MIT licence, see `licenses/phaser-MIT.txt`)
- Font: DM Sans (SIL Open Font License 1.1)
