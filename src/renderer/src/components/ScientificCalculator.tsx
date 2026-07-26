import { useCalculator } from '../hooks/useCalculator'
import { Copy } from 'lucide-react'

type Props = {
  addHistory: (expr: string, res: string) => void
}

export function ScientificCalculator({ addHistory }: Props) {
  const { expression, result, handleInput, clear, deleteLast, calculate } = useCalculator(addHistory)

  const buttons = [
    { label: 'sin', action: () => handleInput('sin('), className: 'text-secondary' },
    { label: 'cos', action: () => handleInput('cos('), className: 'text-secondary' },
    { label: 'tan', action: () => handleInput('tan('), className: 'text-secondary' },
    { label: 'C', action: clear, className: 'text-red-500 bg-red-500/10 hover:bg-red-500/20' },
    { label: '⌫', action: deleteLast, className: 'text-red-500 bg-red-500/10 hover:bg-red-500/20' },

    { label: 'log', action: () => handleInput('log10('), className: 'text-secondary' },
    { label: 'ln', action: () => handleInput('log('), className: 'text-secondary' },
    { label: '(', action: () => handleInput('('), className: 'text-primary bg-primary/10 hover:bg-primary/20' },
    { label: ')', action: () => handleInput(')'), className: 'text-primary bg-primary/10 hover:bg-primary/20' },
    { label: '/', action: () => handleInput('/'), className: 'text-primary bg-primary/10 hover:bg-primary/20' },

    { label: 'π', action: () => handleInput('pi'), className: 'text-secondary' },
    { label: '7', action: () => handleInput('7') },
    { label: '8', action: () => handleInput('8') },
    { label: '9', action: () => handleInput('9') },
    { label: '*', action: () => handleInput('*'), className: 'text-primary bg-primary/10 hover:bg-primary/20' },

    { label: 'e', action: () => handleInput('e'), className: 'text-secondary' },
    { label: '4', action: () => handleInput('4') },
    { label: '5', action: () => handleInput('5') },
    { label: '6', action: () => handleInput('6') },
    { label: '-', action: () => handleInput('-'), className: 'text-primary bg-primary/10 hover:bg-primary/20' },

    { label: '^', action: () => handleInput('^'), className: 'text-secondary' },
    { label: '1', action: () => handleInput('1') },
    { label: '2', action: () => handleInput('2') },
    { label: '3', action: () => handleInput('3') },
    { label: '+', action: () => handleInput('+'), className: 'text-primary bg-primary/10 hover:bg-primary/20' },

    { label: '√', action: () => handleInput('sqrt('), className: 'text-secondary' },
    { label: '0', action: () => handleInput('0'), className: 'col-span-2' },
    { label: '.', action: () => handleInput('.') },
    { label: '=', action: calculate, className: 'bg-primary text-white hover:bg-primary-dark' },
  ]

  const copyResult = () => {
    if (result && result !== 'Error') {
      navigator.clipboard.writeText(result)
    }
  }

  return (
    <div className="h-full flex flex-col p-6 max-w-2xl mx-auto w-full">
      <div className="flex-1 flex flex-col justify-end items-end p-4 mb-6 rounded-2xl bg-black/5 dark:bg-white/5 border border-white/10 relative group">
        <button 
          onClick={copyResult}
          className="absolute top-4 right-4 p-2 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity hover:bg-white/20"
          title="Copy Result"
        >
          <Copy size={16} />
        </button>
        <div className="text-2xl text-gray-500 dark:text-gray-400 min-h-[32px] break-all text-right w-full">
          {expression}
        </div>
        <div className="text-5xl font-semibold mt-2 break-all text-right w-full">
          {result || '0'}
        </div>
      </div>
      
      <div className="grid grid-cols-5 gap-3">
        {buttons.map((btn, i) => (
          <button
            key={i}
            onClick={btn.action}
            className={`h-14 rounded-2xl text-lg font-medium transition-all active:scale-95 flex items-center justify-center
              ${btn.className || 'bg-white/20 dark:bg-black/20 hover:bg-white/40 dark:hover:bg-black/40'}
            `}
          >
            {btn.label}
          </button>
        ))}
      </div>
    </div>
  )
}
