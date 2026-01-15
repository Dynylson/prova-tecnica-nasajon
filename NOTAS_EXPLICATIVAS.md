## Arquitetura e Organização do Código
Organizei o código em módulos separados por responsabilidade. A estrutura modular inclui helpers para requisições HTTP genéricas e manipulação de strings (normalização e Levenshtein), além de services para autenticação Supabase, integração com API do IBGE, leitura e escrita de arquivos CSV, lógica de processamento e estatísticas, e envio de resultados para API de correção. Esta abordagem facilita manutenção e testes, pois cada módulo tem uma responsabilidade única seguindo o princípio SRP. O código se torna reutilizável em outros projetos e fica mais fácil de entender e navegar.

## Estratégia de Matching de Municípios
Implementei uma estratégia de dois níveis para o matching de municípios. O primeiro nível é o match exato normalizado, onde strings como "São Paulo" e "Sao Paulo" são consideradas iguais após remover acentos e converter para minúsculas, capturando variações simples. Quando não há match exato, o segundo nível entra em ação com match fuzzy usando a distância de Levenshtein. Este algoritmo calcula quantas operações (inserir, remover ou substituir) são necessárias para transformar uma string em outra, aceitando até 3 caracteres de diferença. Por exemplo, "Curitba" para "Curitiba" tem distância 1, assim como "Belo Horzionte" para "Belo Horizonte", e "Santoo Andre" para "Santo André" tem distância 3.
Escolhi Levenshtein porque captura erros de digitação comuns, é um algoritmo padrão da indústria para similaridade de strings e é matematicamente preciso. Quando há múltiplas correspondências com mesma distância, implementei priorização regional seguindo a ordem: Sudeste, Sul, Centro-Oeste, Nordeste e Norte. A razão é que municípios de regiões mais populosas tendem a ser mais relevantes.

## Sistema de Status de Resultado

Implementei três status diferentes para transparência sobre a qualidade do matching. O status "OK" indica que o município foi encontrado com sucesso. "AMBIGUO" significa que existem múltiplos municípios com nome idêntico, como Santo André que existe tanto em SP quanto em PB. "NAO_ENCONTRADO" indica que nenhuma correspondência foi encontrada. Este sistema permite análise de casos problemáticos e ajuda a identificar dados que precisam de revisão manual.

## Escolhas Tecnológicas

Optei por usar a Fetch API ao invés do módulo https nativo porque o código fica muito mais limpo e moderno. Onde antes eram necessárias aproximadamente 25 linhas com callbacks e eventos, agora bastam 2 linhas limpas com async/await. As vantagens incluem código mais limpo e moderno, ser nativo do Node.js 18+, suporte nativo a async/await e menos verbosidade.
Decidi não usar dependências externas, utilizando apenas módulos nativos do Node.js como fs para arquivos e fetch para HTTP. Esta decisão facilita a execução sem necessidade de npm install, reduz vulnerabilidades de segurança e torna o código mais portável.

## Tratamento de Erros e Estatísticas

Implementei uma estratégia onde erros vão para stderr usando console.error, enquanto sucesso e resultados vão para stdout usando console.log. Isso permite separar logs de erro dos resultados. Exemplos incluem mensagens como "Municipality not found: Curitba" e "Error fetching municipalities from IBGE:". Também implementei um contador de erros de API para rastrear falhas na API do IBGE.
Para o cálculo de estatísticas, especialmente as médias por região, implementei uma lógica que só considera municípios com status "OK". Isso porque municípios não encontrados ou ambíguos não devem contaminar as estatísticas, e dados incertos não devem entrar nos cálculos.

## Padrões de Código

Mantive nomes de funções e variáveis em inglês seguindo o padrão da indústria, facilitando colaboração internacional e mantendo um aspecto mais profissional. A única exceção foram as chaves da API em português como municipio_input e medias_por_regiao, pois são parte da especificação do desafio.

## Decisões que não tomei

Não usei biblioteca de fuzzy matching como fuse.js porque Levenshtein puro é suficiente para o caso de uso e evita dependências externas. Não implementei cache de requisições IBGE já que a API é chamada uma vez por execução e o overhead de cache seria desnecessário. Não validei o formato do CSV pois o input é controlado e fornecido pelo desafio, priorizando simplicidade sobre robustez desnecessária. E não usei TypeScript porque o desafio permite JavaScript, reduzindo configuração e focando mais no algoritmo.

## Melhorias para Produção

Se este fosse um sistema real, implementaria testes unitários com Jest para testar cada função com cobertura de 80% ou mais. Adicionaria validação de input usando schema validation com Zod ou Joi e tratamento de CSV malformado. Implementaria logging estruturado com Winston ou Pino, gerando logs em JSON para análise. Adicionaria cache da API IBGE usando Redis ou arquivo local, já que esses dados mudam raramente. Implementaria métricas para rastrear tempo de execução, taxa de sucesso e distribuição de status. E finalmente, migraria para TypeScript para ter type safety e melhor suporte de IDE.