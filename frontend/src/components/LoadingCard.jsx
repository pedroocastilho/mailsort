export default function LoadingCard() {
  return (
    <div className="space-y-4">
      <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
        <div className="flex items-start justify-between mb-5">
          <div>
            <div className="h-2.5 w-20 bg-gray-100 rounded animate-pulse-soft mb-3" />
            <div className="h-7 w-32 bg-gray-100 rounded-full animate-pulse-soft" />
          </div>
          <div className="text-right">
            <div className="h-2.5 w-16 bg-gray-100 rounded animate-pulse-soft mb-2" />
            <div className="h-9 w-14 bg-gray-100 rounded animate-pulse-soft" />
          </div>
        </div>
        <div className="h-1.5 bg-gray-100 rounded-full animate-pulse-soft" />
        <div className="mt-5 pt-5 border-t border-gray-100">
          <div className="h-2.5 w-24 bg-gray-100 rounded animate-pulse-soft mb-3" />
          <div className="space-y-2">
            <div className="h-3 w-full bg-gray-100 rounded animate-pulse-soft" />
            <div className="h-3 w-4/5 bg-gray-100 rounded animate-pulse-soft" />
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
        <div className="h-2.5 w-32 bg-gray-100 rounded animate-pulse-soft mb-4" />
        <div className="space-y-2">
          <div className="h-3 w-full bg-gray-100 rounded animate-pulse-soft" />
          <div className="h-3 w-5/6 bg-gray-100 rounded animate-pulse-soft" />
          <div className="h-3 w-3/4 bg-gray-100 rounded animate-pulse-soft" />
          <div className="h-3 w-4/5 bg-gray-100 rounded animate-pulse-soft" />
        </div>
      </div>
    </div>
  )
}
