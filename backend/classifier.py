import io
import json
import re
import unicodedata

import nltk
import pdfplumber
import anthropic
from nltk.corpus import stopwords
from nltk.stem import RSLPStemmer
from nltk.tokenize import word_tokenize

nltk.download("stopwords", quiet=True)
nltk.download("punkt", quiet=True)
nltk.download("punkt_tab", quiet=True)
nltk.download("rslp", quiet=True)


class NLPPreprocessor:
    """
    Responsável pelo pré-processamento linguístico do texto antes da classificação.
    Etapas: normalização → tokenização → remoção de stop words → stemming.
    """

    def __init__(self):
        self._stop_words = set(stopwords.words("portuguese"))
        self._stemmer = RSLPStemmer()

    def preprocess(self, text: str) -> str:
        text = unicodedata.normalize("NFC", text)
        text = re.sub(r"\r\n|\r", "\n", text)
        text = re.sub(r"\n{3,}", "\n\n", text)
        text = re.sub(r" {2,}", " ", text)
        text = text.strip()

        tokens = word_tokenize(text.lower(), language="portuguese")
        tokens = [t for t in tokens if t.isalpha() and t not in self._stop_words]
        stemmed = [self._stemmer.stem(t) for t in tokens]

        return " ".join(stemmed)

    def clean_only(self, text: str) -> str:
        text = unicodedata.normalize("NFC", text)
        text = re.sub(r"\r\n|\r", "\n", text)
        text = re.sub(r"\n{3,}", "\n\n", text)
        text = re.sub(r" {2,}", " ", text)
        return text.strip()


class EmailClassifier:
    _SYSTEM_PROMPT = """\
Você é um sistema de classificação de emails corporativos do setor financeiro.

Analise o email fornecido e retorne exatamente um objeto JSON com esta estrutura:
{
  "classification": "Produtivo" ou "Improdutivo",
  "confidence": <inteiro de 0 a 100>,
  "reasoning": "<justificativa objetiva em no máximo duas frases>",
  "suggested_response": "<resposta profissional adequada ao email>"
}

Critérios de classificação:
- Produtivo: email que exige ação, resposta ou acompanhamento — solicitações, dúvidas, atualizações de status, reclamações, pedidos de suporte.
- Improdutivo: email que não exige ação imediata — felicitações, agradecimentos, avisos sem demanda.

Diretrizes para a resposta sugerida:
- Escrita em português brasileiro, tom profissional e conciso.
- Para emails produtivos: confirme o recebimento e indique o próximo passo esperado.
- Para emails improdutivos: responda de forma cordial e breve.

Retorne apenas o JSON. Sem texto adicional, sem blocos de código markdown."""

    def __init__(self, api_key: str):
        self._client = anthropic.Anthropic(api_key=api_key)
        self.preprocessor = NLPPreprocessor()

    def extract_pdf_text(self, content: bytes) -> str:
        with pdfplumber.open(io.BytesIO(content)) as pdf:
            pages = [page.extract_text() or "" for page in pdf.pages]
        return "\n".join(pages).strip()

    def classify(self, email_text: str) -> dict:
        clean_text = self.preprocessor.clean_only(email_text)
        preprocessed = self.preprocessor.preprocess(email_text)

        user_message = f"Tokens pré-processados (NLP): {preprocessed}\n\nEmail original:\n---\n{clean_text}\n---"

        response = self._client.messages.create(
            model="claude-haiku-4-5-20251001",
            max_tokens=1024,
            system=self._SYSTEM_PROMPT,
            messages=[
                {"role": "user", "content": user_message},
            ],
        )

        raw = response.content[0].text.strip()
        raw = re.sub(r"^```(?:json)?\s*", "", raw)
        raw = re.sub(r"\s*```$", "", raw)
        return json.loads(raw)
