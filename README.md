# MailSort — Classificador Inteligente de Emails

Aplicação web que utiliza IA (Claude da Anthropic) para classificar emails em **Produtivo** ou **Improdutivo** e sugerir respostas automáticas adequadas ao contexto.

## Arquitetura

```
email-classifier/
├── backend/          # API Python com FastAPI
├── frontend/         # Interface React com Vite + Tailwind
└── samples/          # Emails de exemplo para testes
```

**Stack:**
- Backend: Python 3.10+, FastAPI, Anthropic Claude API, NLTK, pdfplumber
- Frontend: React 18, Vite, Tailwind CSS
- Deploy: Render (backend) + Vercel (frontend)

## Pré-requisitos

- Python 3.10+
- Node.js 18+
- Chave de API da Anthropic — crie em [console.anthropic.com](https://console.anthropic.com)

---

## Rodando localmente

### 1. Backend

```bash
cd backend

# Criar e ativar ambiente virtual
python -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\Activate.ps1

# Instalar dependências
pip install -r requirements.txt

# Configurar variável de ambiente
cp .env.example .env
# Abra o .env e substitua 'your_api_key_here' pela sua chave Anthropic

# Iniciar o servidor
uvicorn main:app --reload --port 8000
```

O backend estará disponível em `http://localhost:8000`.
Documentação automática da API: `http://localhost:8000/docs`

### 2. Frontend

```bash
cd frontend

# Instalar dependências
npm install

# Configurar variável de ambiente
cp .env.example .env
# .env já aponta para http://localhost:8000 por padrão

# Iniciar o servidor de desenvolvimento
npm run dev
```

O frontend estará disponível em `http://localhost:5173`.

---

## Deploy em produção

### Backend no Render

1. Crie uma conta em [render.com](https://render.com)
2. Novo serviço → **Web Service** → conecte o repositório
3. Configure:
   - **Root Directory:** `backend`
   - **Build Command:** `pip install -r requirements.txt`
   - **Start Command:** `uvicorn main:app --host 0.0.0.0 --port $PORT`
4. Em **Environment Variables**, adicione:
   - `ANTHROPIC_API_KEY` = sua chave da API
5. Deploy e copie a URL gerada (ex: `https://mailsort-api.onrender.com`)

### Frontend na Vercel

1. Crie uma conta em [vercel.com](https://vercel.com)
2. Importe o repositório e configure:
   - **Root Directory:** `frontend`
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
3. Em **Environment Variables**, adicione:
   - `VITE_API_URL` = URL do backend no Render (sem barra no final)
4. Deploy

---

## Como usar

1. Acesse a aplicação pelo link da Vercel
2. Cole o texto do email diretamente ou faça upload de um arquivo `.txt` ou `.pdf`
3. Clique em **Classificar email**
4. O resultado exibe:
   - Classificação (**Produtivo** ou **Improdutivo**)
   - Índice de confiança com barra visual
   - Justificativa da classificação
   - Resposta automática sugerida (com botão de copiar)
5. O histórico de análises da sessão fica disponível na aba **Histórico**

Emails de exemplo para teste estão na pasta `samples/`.

---

## Funcionamento da IA

O módulo `classifier.py` realiza as seguintes etapas:

### 1. Pré-processamento NLP (via NLTK)

A classe `NLPPreprocessor` aplica uma pipeline linguística completa ao texto recebido:

- **Normalização:** normalização Unicode (NFC), padronização de quebras de linha e remoção de espaços redundantes
- **Tokenização:** segmentação do texto em tokens individuais com `word_tokenize` configurado para o português
- **Remoção de stop words:** eliminação de palavras sem valor semântico (artigos, preposições, conjunções) usando o corpus `stopwords` do NLTK em português
- **Stemming:** redução de cada token à sua raiz morfológica com o `RSLPStemmer` (Removedor de Sufixos da Língua Portuguesa), algoritmo desenvolvido especificamente para o português brasileiro

### 2. Classificação e geração de resposta

O texto pré-processado (tokens stemizados) é enviado ao Claude junto com o texto original limpo. Essa combinação permite que o modelo use tanto o contexto linguístico reduzido quanto a leitura completa do email para:

- Determinar a categoria: **Produtivo** ou **Improdutivo**
- Calcular o índice de confiança (0–100)
- Gerar uma justificativa objetiva
- Sugerir uma resposta automática adequada

### 3. Extração de PDF

Arquivos `.pdf` têm seu texto extraído via `pdfplumber` antes de entrar na pipeline de pré-processamento.

**Modelo:** `claude-haiku-4-5-20251001` com `temperature` baixa para respostas consistentes e determinísticas.

## Disponibilidade

O backend está hospedado no Render (plano gratuito) e monitorado via UptimeRobot
a cada 5 minutos para evitar cold start. O endpoint `/health` é usado como
heartbeat para manter o servidor ativo.

> **Nota sobre a primeira requisição:** O Render no plano gratuito realiza 
> spin down do servidor após períodos de inatividade, ignorando pings externos.
> Isso significa que a primeira requisição após um período sem uso pode levar 
> entre 30 e 60 segundos enquanto o servidor reinicia. As requisições seguintes 
> respondem normalmente em ~250ms.
>
> Para eliminar esse comportamento, a solução seria migrar para um plano pago 
> no Render, ou utilizar plataformas como Railway ou Fly.io que oferecem 
> instâncias sempre ativas no plano gratuito. Para o contexto atual de portfólio, 
> o cold start ocasional é aceitável.

---

*Pedro Castilho • castilhodev.com.br • github.com/pedroocastilho*
