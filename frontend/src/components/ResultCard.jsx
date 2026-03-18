import { useState } from 'react'

export default function ResultCard({ result }) {
  const [copied, setCopied] = useState(false)
  const isProductive = result.classification === 'Produtivo'

  const handleCopy = () => {
    navigator.clipboard.writeText(result.suggested_response)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="animate-slide-up space-y-4">
      <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
        <div className="flex items-start justify-between mb-5">
          <div>
            <p className="text-[11px] font-semibold text-gray-400 uppercase tracking-widest mb-2">
              Classificação
            </p>
            <div className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-sm font-semibold ${
              isProductive
                ? 'bg-emerald-50 text-emerald-700'
                : 'bg-red-50 text-red-700'
            }`}>
              <span className={`w-2 h-2 rounded-full ${isProductive ? 'bg-emerald-500' : 'bg-red-500'}`} />
              {result.classification}
            </div>
          </div>
          <div className="text-right">
            <p className="text-[11px] font-semibold text-gray-400 uppercase tracking-widest mb-1">
              Confiança
            </p>
            <p className="text-3xl font-semibold text-gray-900 tabular-nums">
              {result.confidence}
              <span className="text-base font-normal text-gray-400">%</span>
            </p>
          </div>
        </div>

        <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
          <div
            className={`h-full rounded-full confidence-bar ${
              isProductive ? 'bg-emerald-500' : 'bg-red-500'
            }`}
            style={{ width: `${result.confidence}%` }}
          />
        </div>

        <div className="mt-5 pt-5 border-t border-gray-100">
          <p className="text-[11px] font-semibold text-gray-400 uppercase tracking-widest mb-2">
            Justificativa
          </p>
          <p className="text-sm text-gray-700 leading-relaxed">{result.reasoning}</p>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
        <div className="flex items-center justify-between mb-4">
          <p className="text-[11px] font-semibold text-gray-400 uppercase tracking-widest">
            Resposta sugerida
          </p>
          <button
            onClick={handleCopy}
            className={`flex items-center gap-1.5 text-xs font-medium border rounded-md px-2.5 py-1 transition-all ${
              copied
                ? 'border-emerald-300 text-emerald-600 bg-emerald-50'
                : 'border-gray-200 text-gray-500 hover:text-gray-900 hover:border-gray-400'
            }`}
          >
            {copied ? (
              <>
                <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
                Copiado
              </>
            ) : (
              <>
                <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect width="14" height="14" x="8" y="8" rx="2" ry="2" />
                  <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
                </svg>
                Copiar
              </>
            )}
          </button>
        </div>
        <p className="text-sm text-gray-700 leading-relaxed font-mono whitespace-pre-wrap">
          {result.suggested_response}
        </p>
      </div>
    </div>
  )
}
