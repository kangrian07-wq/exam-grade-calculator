# exam-grade-calculator

A tiny, offline exam grade calculator for teachers. Paste your class
list, get scores, pass/fail against the pass mark (KKM), class
statistics, and a CSV download. Everything runs in the browser —
student data never leaves the device.

## Try it in 1 minute

Open `index.html` in any browser, or serve the folder:

```sh
python3 -m http.server 8000   # then open http://localhost:8000
```

Paste one student per line:

```text
Ani, 18
Budi, 12
Citra, 20
```

Set total questions and pass mark, click **Calculate**.

## Details

- Score = correct / total × 100, pass mark (KKM) configurable
- Average, highest, lowest, passed / below-pass-mark counts
- CSV export for grade books and spreadsheets
- No build step, no dependencies; also deployable as-is to GitHub Pages

## Tests

```sh
node --test calc.test.js
```

MIT licensed.
