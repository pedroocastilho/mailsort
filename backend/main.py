from fastapi import FastAPI, UploadFile, File, Form, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from typing import Optional
import os
from dotenv import load_dotenv
from classifier import EmailClassifier

load_dotenv()

app = FastAPI(
    title="MailSort API",
    version="1.0.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["GET", "POST"],
    allow_headers=["*"],
)

_api_key = os.getenv("ANTHROPIC_API_KEY")
if not _api_key:
    raise RuntimeError("Variável de ambiente ANTHROPIC_API_KEY não configurada.")

classifier = EmailClassifier(api_key=_api_key)


@app.get("/health")
def health_check():
    return {"status": "ok", "version": "1.0.0"}


@app.post("/api/classify")
async def classify_email(
    text: Optional[str] = Form(default=None),
    file: Optional[UploadFile] = File(default=None),
):
    if not text and not file:
        raise HTTPException(status_code=400, detail="Forneça um texto ou arquivo.")

    if file:
        if not file.filename.endswith((".txt", ".pdf")):
            raise HTTPException(
                status_code=400,
                detail="Formato não suportado. Use .txt ou .pdf.",
            )
        raw = await file.read()
        try:
            email_text = (
                classifier.extract_pdf_text(raw)
                if file.filename.endswith(".pdf")
                else raw.decode("utf-8")
            )
        except Exception:
            raise HTTPException(
                status_code=422,
                detail="Não foi possível processar o arquivo enviado.",
            )
    else:
        email_text = text

    if not email_text or not email_text.strip():
        raise HTTPException(status_code=400, detail="O conteúdo do email está vazio.")

    try:
        result = classifier.classify(email_text)
    except Exception as exc:
        raise HTTPException(
            status_code=500,
            detail=f"Erro ao classificar o email: {str(exc)}",
        )

    return result
