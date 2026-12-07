# IPL Schedule Scraper

A Node.js script that scrapes **IPL 2024 fixtures** and **today's live matches** from Cricbuzz using Axios and Cheerio,
and writes the results as JSON to `results/`. It was used to collect data for CricBot.

```bash
npm install
node index.js
```
Scraping depends on Cricbuzz's current HTML structure and may need its selectors updated.
