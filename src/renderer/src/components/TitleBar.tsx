import { Minus, Square, X } from 'lucide-react'

export function TitleBar() {
  const handleMinimize = () => {
    window.electron.ipcRenderer.send('window-minimize')
  }

  const handleMaximize = () => {
    window.electron.ipcRenderer.send('window-maximize')
  }

  const handleClose = () => {
    window.electron.ipcRenderer.send('window-close')
  }

  return (
    <div className="titlebar h-10 w-full flex justify-between items-center px-4 border-b border-[var(--border-color)] bg-[var(--surface-color)]/50 backdrop-blur-md z-50">
      <div className="flex items-center gap-2 font-semibold text-sm">
        <div className="w-4 h-4 bg-primary rounded-full"></div>
        NovaCalc
      </div>
      <div className="flex items-center no-drag">
        <button
          onClick={handleMinimize}
          className="p-2 hover:bg-black/10 dark:hover:bg-white/10 rounded transition-colors"
        >
          <Minus size={16} />
        </button>
        <button
          onClick={handleMaximize}
          className="p-2 hover:bg-black/10 dark:hover:bg-white/10 rounded transition-colors"
        >
          <Square size={14} />
        </button>
        <button
          onClick={handleClose}
          className="p-2 hover:bg-red-500 hover:text-white rounded transition-colors"
        >
          <X size={16} />
        </button>
      </div>
    </div>
  )
}
