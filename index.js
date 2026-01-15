const { login } = require('./services/auth');
const { fetchMunicipalities } = require('./services/ibge');
const { processMunicipalities } = require('./services/processor');
const { generateResultCSV } = require('./services/csv');
const { sendStats } = require('./services/api');

async function main() {
  try {
    const email = process.env.SUPABASE_EMAIL;
    const password = process.env.SUPABASE_PASSWORD;

    if (!email || !password) {
      console.error('Please set SUPABASE_EMAIL and SUPABASE_PASSWORD environment variables');
      process.exit(1);
    }

    const accessToken = await login(email, password);
    const municipalities = await fetchMunicipalities();
    const { results, stats } = await processMunicipalities(municipalities);
    generateResultCSV(results);
    await sendStats(accessToken, stats);
  } catch (error) {
    console.error('Error:', error.message);
    process.exit(1);
  }
}

main();
