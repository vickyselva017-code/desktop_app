import { HistoryItem } from '../App'
import { Trash2, X } from 'lucide-react'

type Props = {
  history: HistoryItem[]
  clearHistory: () => void
  close: () => void
}

export function HistoryPanel({ history, clearHistory, close }: Props) {
  return (
    <div className="h-full flex flex-col p-4 w-full relative">
      <div className="flex justify-between items-center mb-6 border-b border-white/10 pb-4">
        <h3 className="text-xl font-bold">History</h3>
        <div className="flex gap-2">
          <button 
            onClick={clearHistory}
            className="p-2 hover:bg-red-500/20 text-red-500 rounded-lg transition-colors"
            title="Clear History"
          >
            <Trash2 size={18} />
          </button>
          <button 
            onClick={close}
            className="p-2 hover:bg-white/10 rounded-lg transition-colors md:hidden"
          >
            <X size={18} />
          </button>
        </div>
      </div>
      
      <div className="flex-1 overflow-y-auto pr-2 custom-scrollbar space-y-4">
        {history.length === 0 ? (
          <div className="text-center text-gray-500 mt-10">No history yet</div>
        ) : (
          history.map((item, idx) => (
            <div key={idx} className="bg-white/5 p-4 rounded-xl hover:bg-white/10 transition-colors border border-white/5">
              <div className="text-gray-500 dark:text-gray-400 text-sm mb-1">{item.expression} =</div>
              <div className="text-xl font-semibold break-all text-primary">{item.result}</div>
            </div>
          ))
        )}
      </div>
    </div>
  )
}
