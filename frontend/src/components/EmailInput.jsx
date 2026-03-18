import { useState, useRef } from 'react'

const EXAMPLES = [
  {
    label: 'Solicitação de suporte',
    text: 'Bom dia,\n\nEstou com dificuldades para acessar o sistema de relatórios desde ontem à tarde. Já tentei reiniciar o navegador e limpar o cache, mas o problema persiste. Preciso acessar os dados para fechar o relatório mensal até amanhã.\n\nPoderiam verificar o que está acontecendo?\n\nAtenciosamente,\nMarcelo Costa',
  },
  {
    label: 'Feliz Natal',
    text: 'Olá equipe,\n\nGostaria de aproveitar esta época do ano para desejar a todos um Feliz Natal e um excelente Ano Novo! Que 2025 traga muitas conquistas e realizações para todos.\n\nAbraços,\nAna Luíza',
  },
  {
    label: 'Atualização de status',
    text: 'Prezados,\n\nVenho por meio desta solicitar uma atualização sobre o status do processo de aprovação de crédito ref. nº 2024-8847, protocolado em 15/11/2024. O prazo estipulado de 10 dias úteis já foi superado e ainda não recebemos nenhuma comunicação.\n\nAguardo retorno.\n\nRespeitosamente,\nFernanda Oliveira',
  },
]

export default function EmailInput({ onSubmit, loading }) {
  const [mode, setMode] = useState('text')
  const [text, setText] = useState('')
  const [file, setFile] = useState(null)
  const [dragging, setDragging] = useState(false)
  const fileRef = useRef(null)

  const handleSubmit = () => {
    if (loading) return
    if (mode === 'text') {
      if (!text.trim()) return
      onSubmit({ type: 'text', text, preview: text.slice(0, 90).replace(/\n/g, ' ') })
    } else {
      if (!file) return
      onSubmit({ type: 'file', file, preview: file.name })
    }
  }

  const handleDrop = (e) => {
    e.preventDefault()
    setDragging(false)
    const dropped = e.dataTransfer.files[0]
    if (dropped) setFile(dropped)
  }

  const canSubmit = mode === 'text' ? text.trim().length > 0 : file !== null

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
      <div className="flex items-center justify-between mb-5">
        <h2 className="font-semibold text-gray-900">Analisar email</h2>
        <div className="flex gap-0.5 bg-gray-100 rounded-lg p-0.5">
          {[
            { key: 'text', label: 'Texto' },
            { key: 'file', label: 'Arquivo' },
          ].map((m) => (
            <button
              key={m.key}
              onClick={() => setMode(m.key)}
              className={`px-3 py-1 rounded-md text-xs font-medium transition-all ${
                mode === m.key
                  ? 'bg-white text-gray-900 shadow-sm'
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              {m.label}
            </button>
          ))}
        </div>
      </div>

      {mode === 'text' ? (
        <>
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Cole o conteúdo do email aqui..."
            rows={10}
            className="w-full resize-none rounded-lg border border-gray-200 p-3.5 text-sm font-mono text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-900/10 focus:border-transparent transition-all leading-relaxed"
          />
          <div className="flex items-center justify-between mt-2 mb-4">
            <span className="text-xs text-gray-400">{text.length} caracteres</span>
            <div className="flex gap-1.5 flex-wrap justify-end">
              {EXAMPLES.map((ex) => (
                <button
                  key={ex.label}
                  onClick={() => setText(ex.text)}
                  className="text-xs text-gray-500 hover:text-gray-900 border border-gray-200 hover:border-gray-400 rounded-md px-2.5 py-1 transition-all"
                >
                  {ex.label}
                </button>
              ))}
            </div>
          </div>
        </>
      ) : (
        <div
          onDragOver={(e) => { e.preventDefault(); setDragging(true) }}
          onDragLeave={() => setDragging(false)}
          onDrop={handleDrop}
          onClick={() => fileRef.current?.click()}
          className={`mb-4 cursor-pointer rounded-lg border-2 border-dashed p-10 text-center transition-all ${
            dragging
              ? 'border-gray-900 bg-gray-50'
              : 'border-gray-200 hover:border-gray-400 hover:bg-gray-50/50'
          }`}
        >
          <input
            ref={fileRef}
            type="file"
            accept=".txt,.pdf"
            className="hidden"
            onChange={(e) => setFile(e.target.files[0] || null)}
          />
          {file ? (
            <div className="flex items-center justify-center gap-3">
              <div className="w-9 h-9 bg-gray-100 rounded-lg flex items-center justify-center shrink-0">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#555" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z" />
                  <polyline points="14 2 14 8 20 8" />
                </svg>
              </div>
              <div className="text-left min-w-0">
                <p className="text-sm font-medium text-gray-900 truncate">{file.name}</p>
                <p className="text-xs text-gray-400">{(file.size / 1024).toFixed(1)} KB</p>
              </div>
              <button
                onClick={(e) => { e.stopPropagation(); setFile(null) }}
                className="ml-2 p-1 text-gray-400 hover:text-gray-700 transition-colors rounded"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </button>
            </div>
          ) : (
            <>
              <svg className="w-8 h-8 mx-auto mb-3 text-gray-300" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                <polyline points="17 8 12 3 7 8" />
                <line x1="12" y1="3" x2="12" y2="15" />
              </svg>
              <p className="text-sm text-gray-500">Arraste um arquivo ou clique para selecionar</p>
              <p className="text-xs text-gray-400 mt-1">.txt ou .pdf</p>
            </>
          )}
        </div>
      )}

      <button
        onClick={handleSubmit}
        disabled={!canSubmit || loading}
        className="w-full bg-[#111] text-white rounded-lg py-2.5 text-sm font-medium hover:bg-gray-800 active:bg-gray-900 disabled:opacity-40 disabled:cursor-not-allowed transition-all"
      >
        {loading ? 'Analisando...' : 'Classificar email'}
      </button>
    </div>
  )
}
