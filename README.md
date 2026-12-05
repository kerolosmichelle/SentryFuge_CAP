# SentryFuge

The website for a school project about a small scientific centrifuge. It explains the idea, how the device works, the parts and the safety side, and it has a results section with charts for speed, efficiency and vibration.

Built with React and Chart.js.

## Note on the numbers

The charts use sample readings from the design stage to lay out the results section. The measured results from the actual device are in the project report, not in this page.

## Running it

```bash
npm install
npm start
```

## Structure

- `src/components/` — one component per section (hero, how it works, results, safety, applications, timeline).
- `src/components/ResultsSection.js` — the charts.
