const fs = require('fs');

function readInputCSV() {
  const content = fs.readFileSync('input.csv', 'utf-8');
  const lines = content.split('\n').filter(l => l.trim());

  const municipalities = [];
  for (let i = 1; i < lines.length; i++) {
    const [municipality, population] = lines[i].split(',');
    if (municipality && population) {
      municipalities.push({
        municipality: municipality.trim(),
        population: parseInt(population.trim())
      });
    }
  }

  return municipalities;
}

function generateResultCSV(results) {
  let csv = 'municipio_input,populacao_input,municipio_ibge,uf,regiao,id_ibge,status\n';

  for (const r of results) {
    csv += `${r.municipio_input},${r.populacao_input},${r.municipio_ibge},${r.uf},${r.regiao},${r.id_ibge},${r.status}\n`;
  }

  fs.writeFileSync('resultado.csv', csv);
}

module.exports = { readInputCSV, generateResultCSV };
