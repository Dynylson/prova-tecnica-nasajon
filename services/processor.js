const { readInputCSV } = require('./csv');
const { findMunicipality } = require('./ibge');

async function processMunicipalities(ibgeMunicipalities) {
  const inputMunicipalities = readInputCSV();
  const results = [];
  const stats = {
    total_municipios: 0,
    total_ok: 0,
    total_nao_encontrado: 0,
    total_erro_api: 0,
    pop_total_ok: 0,
    medias_por_regiao: {}
  };

  stats.total_municipios = inputMunicipalities.length;

  for (const input of inputMunicipalities) {
    const result = findMunicipality(input.municipality, ibgeMunicipalities);

    let row = {
      municipio_input: input.municipality,
      populacao_input: input.population,
      municipio_ibge: '',
      uf: '',
      regiao: '',
      id_ibge: '',
      status: result.status
    };

    if (result.municipality) {
      row.municipio_ibge = result.municipality.nome;
      row.uf = result.municipality.microrregiao.mesorregiao.UF.sigla;
      row.regiao = result.municipality.microrregiao.mesorregiao.UF.regiao.nome;
      row.id_ibge = result.municipality.id;

      if (result.status === 'OK') {
        stats.total_ok++;
        stats.pop_total_ok += input.population;

        if (!stats.medias_por_regiao[row.regiao]) {
          stats.medias_por_regiao[row.regiao] = { soma: 0, count: 0 };
        }
        stats.medias_por_regiao[row.regiao].soma += input.population;
        stats.medias_por_regiao[row.regiao].count++;
      }
    } else {
      stats.total_nao_encontrado++;
    }

    results.push(row);
  }

  for (const region in stats.medias_por_regiao) {
    const average = stats.medias_por_regiao[region].soma / stats.medias_por_regiao[region].count;
    stats.medias_por_regiao[region] = parseFloat(average.toFixed(2));
  }

  return { results, stats };
}

module.exports = { processMunicipalities };
