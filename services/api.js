const { httpsRequest } = require('../helpers/http');

const PROJECT_FUNCTION_URL = 'https://mynxlubykylncinttggu.functions.supabase.co/ibge-submit';

async function sendStats(accessToken, stats) {
  const payload = {
    stats: {
      total_municipios: stats.total_municipios,
      total_ok: stats.total_ok,
      total_nao_encontrado: stats.total_nao_encontrado,
      total_erro_api: stats.total_erro_api,
      pop_total_ok: stats.pop_total_ok,
      medias_por_regiao: stats.medias_por_regiao
    }
  };

  const options = {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${accessToken}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(payload)
  };

  try {
    const response = await httpsRequest(PROJECT_FUNCTION_URL, options);
    console.log('\n- Stats Result -');
    console.log(`Score: ${response.data.score}`);
    console.log(`Feedback: ${response.data.feedback}`);
    return response.data;
  } catch (error) {
    console.error('Error sending stats:', error.message);
    throw error;
  }
}

module.exports = { sendStats };
