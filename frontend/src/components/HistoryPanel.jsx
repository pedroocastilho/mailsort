export default function HistoryPanel({ history }) {
  if (history.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-24 text-center">
        <div className="w-12 h-12 rounded-xl bg-gray-100 flex items-center justify-center mb-4">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#aaa" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
            <path d="M3 3v5h5" />
            <path d="M12 7v5l4 2" />
          </svg>
        </div>
        <p className="text-sm text-gray-400">Nenhum email analisado ainda.</p>
      </div>
    )
  }

  const productive = history.filter((h) => h.classification === 'Produtivo').length
  const unproductive = history.length - productive

  return (
    <div>
      <div className="grid grid-cols-3 gap-4 mb-6">
        {[
          { label: 'Total analisado', value: history.length, color: 'text-gray-900' },
          { label: 'Produtivos', value: productive, color: 'text-emerald-600' },
          { label: 'Improdutivos', value: unproductive, color: 'text-red-600' },
        ].map((stat) => (
          <div key={stat.label} className="bg-white rounded-xl border border-gray-200 p-5 shadow-sm">
            <p className="text-[11px] font-semibold text-gray-400 uppercase tracking-widest mb-1.5">
              {stat.label}
            </p>
            <p className={`text-3xl font-semibold tabular-nums ${stat.color}`}>{stat.value}</p>
          </div>
        ))}
      </div>

      <div className="space-y-3">
        {history.map((item) => {
          const isProductive = item.classification === 'Produtivo'
          const date = new Date(item.timestamp)
          const time = date.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })

          return (
            <div
              key={item.id}
              className="bg-white rounded-xl border border-gray-200 p-5 shadow-sm animate-slide-up"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-start gap-3 min-w-0">
                  <span className={`mt-0.5 w-2 h-2 rounded-full shrink-0 ${
                    isProductive ? 'bg-emerald-500' : 'bg-red-500'
                  }`} />
                  <div className="min-w-0">
                    <p className="text-sm text-gray-700 truncate">{item.preview}</p>
                    <p className="text-xs text-gray-400 mt-1 line-clamp-2 leading-relaxed">
                      {item.reasoning}
                    </p>
                  </div>
                </div>

                <div className="text-right shrink-0">
                  <span className={`inline-block text-xs font-semibold px-2.5 py-0.5 rounded-full ${
                    isProductive
                      ? 'bg-emerald-50 text-emerald-700'
                      : 'bg-red-50 text-red-700'
                  }`}>
                    {item.classification}
                  </span>
                  <p className="text-[11px] text-gray-400 mt-1.5 font-mono">{time} · {item.confidence}%</p>
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
