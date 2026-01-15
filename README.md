# Prova Técnica Nasajon

## Pré-requisitos

- Node.js 18+ (para suporte a `fetch` nativo)

## Como executar

### 1. Criar conta no Supabase

```bash
curl -X POST "https://mynxlubykylncinttggu.supabase.co/auth/v1/signup" \
  -H "Content-Type: application/json" \
  -H "apikey: eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im15bnhsdWJ5a3lsbmNpbnR0Z2d1Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjUxODg2NzAsImV4cCI6MjA4MDc2NDY3MH0.Z-zqiD6_tjnF2WLU167z7jT5NzZaG72dWH0dpQW1N-Y" \
  -d '{"email": "seu@email.com", "password": "suasenha", "data": {"nome": "Seu Nome"}}'
```

### 2. Executar programa

**Windows (PowerShell):**
```powershell
$env:SUPABASE_EMAIL="seu@email.com"; $env:SUPABASE_PASSWORD="suasenha"; node index.js
```

**Windows (CMD):**
```cmd
set SUPABASE_EMAIL=seu@email.com
set SUPABASE_PASSWORD=suasenha
node index.js
```

**Linux/Mac:**
```bash
SUPABASE_EMAIL=seu@email.com SUPABASE_PASSWORD=suasenha node index.js
```
