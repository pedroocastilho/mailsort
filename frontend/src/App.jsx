import { useState } from 'react'
import EmailInput from './components/EmailInput'
import ResultCard from './components/ResultCard'
import LoadingCard from './components/LoadingCard'
import HistoryPanel from './components/HistoryPanel'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000'

function MailIcon({ size = 16, color = 'currentColor' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <rect width="20" height="16" x="2" y="4" rx="2" />
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
    </svg>
  )
}

function EmptyState() {
  return (
    <div className="h-full flex flex-col items-center justify-center border border-dashed border-gray-200 rounded-xl p-12 text-center">
      <div className="w-12 h-12 rounded-xl bg-gray-100 flex items-center justify-center mb-4">
        <MailIcon size={20} color="#aaa" />
      </div>
      <p className="text-sm text-gray-400">O resultado aparecerá aqui após a análise.</p>
    </div>
  )
}

export default function App() {
  const [result, setResult] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [history, setHistory] = useState([])
  const [activeTab, setActiveTab] = useState('classifier')

  const handleSubmit = async (payload) => {
    setLoading(true)
    setError(null)
    setResult(null)

    try {
      const formData = new FormData()
      if (payload.type === 'text') {
        formData.append('text', payload.text)
      } else {
        formData.append('file', payload.file)
      }

      const response = await fetch(`${API_URL}/api/classify`, {
        method: 'POST',
        body: formData,
      })

      if (!response.ok) {
        const err = await response.json()
        throw new Error(err.detail || 'Erro ao processar o email.')
      }

      const data = await response.json()
      setResult(data)
      setHistory((prev) => [
        { ...data, id: Date.now(), timestamp: new Date(), preview: payload.preview },
        ...prev,
      ])
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-[#f9f9f7] flex flex-col">
      <header className="bg-[#111] text-white shrink-0">
        <div className="max-w-6xl mx-auto px-6 h-14 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 bg-white rounded-md flex items-center justify-center">
              <MailIcon size={15} color="#111" />
            </div>
            <span className="font-semibold tracking-tight text-[15px]">MailSort</span>
          </div>

          <nav className="flex gap-1 bg-white/10 rounded-lg p-1">
            {[
              { key: 'classifier', label: 'Classificador' },
              { key: 'history', label: history.length > 0 ? `Histórico (${history.length})` : 'Histórico' },
            ].map((tab) => (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key)}
                className={`px-3.5 py-1.5 rounded-md text-sm font-medium transition-all ${
                  activeTab === tab.key
                    ? 'bg-white text-[#111]'
                    : 'text-white/60 hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </nav>
        </div>
      </header>

      <main className="flex-1 max-w-6xl w-full mx-auto px-6 py-8">
        {activeTab === 'classifier' ? (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
            <EmailInput onSubmit={handleSubmit} loading={loading} />

            <div className="min-h-[400px] flex flex-col">
              {error && (
                <div className="animate-slide-up bg-red-50 border border-red-200 rounded-xl p-4 text-red-700 text-sm">
                  {error}
                </div>
              )}
              {loading && <LoadingCard />}
              {result && !loading && <ResultCard result={result} />}
              {!result && !loading && !error && <EmptyState />}
            </div>
          </div>
        ) : (
          <HistoryPanel history={history} />
        )}
      </main>

      <footer className="shrink-0 text-center py-6 text-xs text-gray-400">
        Powered by Claude AI
      </footer>
    </div>
  )
}
