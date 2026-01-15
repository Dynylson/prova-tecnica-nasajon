const { httpsRequest } = require('../helpers/http');

const SUPABASE_URL = 'https://mynxlubykylncinttggu.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im15bnhsdWJ5a3lsbmNpbnR0Z2d1Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjUxODg2NzAsImV4cCI6MjA4MDc2NDY3MH0.Z-zqiD6_tjnF2WLU167z7jT5NzZaG72dWH0dpQW1N-Y';

async function login(email, password) {
  const url = `${SUPABASE_URL}/auth/v1/token?grant_type=password`;
  const options = {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'apikey': SUPABASE_ANON_KEY
    },
    body: JSON.stringify({ email, password })
  };

  try {
    const response = await httpsRequest(url, options);
    if (response.data.access_token) {
      return response.data.access_token;
    } else {
      throw new Error('Error logging in: ' + JSON.stringify(response.data));
    }
  } catch (error) {
    console.error('Error logging in:', error.message);
    throw error;
  }
}

module.exports = { login };
