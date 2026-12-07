const axios = require('axios');
const cheerio = require('cheerio');
const fs = require('fs');
const path = require('path');

// Folder to save
const outputFolder = path.join(__dirname, 'results');

// Create folder if not exist
if (!fs.existsSync(outputFolder)) {
  fs.mkdirSync(outputFolder, { recursive: true });
}

// 1. Get All IPL 2024 Matches (Upcoming, Completed, etc.)
async function fetchAllIPLMatches() {
  try {
    const { data } = await axios.get('https://www.cricbuzz.com/cricket-series/7607/indian-premier-league-2024/matches');
    const $ = cheerio.load(data);

    const matches = [];

    $('.cb-col-100.cb-col.cb-schdl').each((i, elem) => {
      const title = $(elem).find('.text-hvr-underline').text().trim();
      const date = $(elem).find('.schedule-date').text().trim();
      const venue = $(elem).find('.schedule-desc').text().trim();
      const status = $(elem).find('.cb-text-live, .cb-text-complete, .cb-text-scheduled').text().trim();

      if (title) {
        matches.push({ title, date, venue, status });
      }
    });

    const outputPath = path.join(outputFolder, 'ipl_all_matches_2024.json');
    fs.writeFileSync(outputPath, JSON.stringify(matches, null, 2));
    console.log(`✅ All IPL Matches saved at ${outputPath}`);
  } catch (error) {
    console.error('❌ Error fetching all IPL matches:', error.message);
  }
}

// 2. Get Today's Live Matches (only if running)
async function fetchTodayLiveMatches() {
  try {
    const { data } = await axios.get('https://www.cricbuzz.com/match-api/livematches.json');

    const matches = data.matches || {};

    const today = new Date();
    const todayDateStr = today.toISOString().split('T')[0]; // yyyy-mm-dd

    const liveIPLMatches = [];

    for (const key in matches) {
      const match = matches[key];
      if (match.series_name.toLowerCase().includes('ipl')) {
        const matchDate = new Date(match.header.start_time);
        const matchDateStr = matchDate.toISOString().split('T')[0];

        if (todayDateStr === matchDateStr) {
          liveIPLMatches.push({
            title: match.header.match_desc,
            series: match.series_name,
            venue: match.venue.name,
            status: match.header.status,
            batsman: match.batsman,
            bowler: match.bowler,
            score: match.bat_team,
            start_time: match.header.start_time
          });
        }
      }
    }

    const outputPath = path.join(outputFolder, 'ipl_today_live_matches.json');
    fs.writeFileSync(outputPath, JSON.stringify(liveIPLMatches, null, 2));
    console.log(`✅ Today's Live IPL Matches saved at ${outputPath}`);
  } catch (error) {
    console.error('❌ Error fetching today\'s live IPL matches:', error.message);
  }
}

// 3. Run both functions
async function run() {
  await fetchAllIPLMatches();
  await fetchTodayLiveMatches();
}

run();