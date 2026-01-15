const { normalize, levenshteinDistance } = require('../helpers/string');

async function fetchMunicipalities() {
  try {
    const response = await fetch('https://servicodados.ibge.gov.br/api/v1/localidades/municipios');
    const municipalities = await response.json();
    return municipalities;
  } catch (error) {
    console.error('Error fetching municipalities from IBGE:', error.message);
    throw error;
  }
}

function findMunicipality(inputName, municipalities) {
  const normalizedName = normalize(inputName);

  let matches = municipalities.filter(m =>
    normalize(m.nome) === normalizedName
  );

  if (matches.length === 1) {
    return { municipality: matches[0], status: 'OK' };
  }

  if (matches.length > 1) {
    return { municipality: matches[0], status: 'AMBIGUO' };
  }

  const candidates = municipalities.map(m => ({
    municipality: m,
    distance: levenshteinDistance(normalize(m.nome), normalizedName)
  })).filter(c => c.distance <= 3)
    .sort((a, b) => {
      if (a.distance !== b.distance) {
        return a.distance - b.distance;
      }
      const regionPriority = { 'Sudeste': 1, 'Sul': 2, 'Centro-Oeste': 3, 'Nordeste': 4, 'Norte': 5 };
      const regionA = a.municipality.microrregiao.mesorregiao.UF.regiao.nome;
      const regionB = b.municipality.microrregiao.mesorregiao.UF.regiao.nome;
      return (regionPriority[regionA] || 99) - (regionPriority[regionB] || 99);
    });

  if (candidates.length > 0) {
    return { municipality: candidates[0].municipality, status: 'OK' };
  }

  console.error(`Municipality not found: ${inputName}`);
  return { municipality: null, status: 'NAO_ENCONTRADO' };
}

module.exports = { fetchMunicipalities, findMunicipality };
