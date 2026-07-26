import { useState, useEffect } from 'react'
import { TitleBar } from './components/TitleBar'
import { Sidebar } from './components/Sidebar'
import { BasicCalculator } from './components/BasicCalculator'
import { ScientificCalculator } from './components/ScientificCalculator'
import { GraphCalculator } from './components/GraphCalculator'
import { UnitConverter } from './components/UnitConverter'
import { HistoryPanel } from './components/HistoryPanel'

export type HistoryItem = {
  expression: string
  result: string
  timestamp: number
}

function App() {
  const [activeTab, setActiveTab] = useState('basic')
  const [theme, setTheme] = useState<'light' | 'dark'>('dark')
  const [showHistory, setShowHistory] = useState(false)
  const [history, setHistory] = useState<HistoryItem[]>([])

  useEffect(() => {
    const savedTheme = localStorage.getItem('theme') as 'light' | 'dark'
    if (savedTheme) setTheme(savedTheme)
    
    const savedHistory = localStorage.getItem('history')
    if (savedHistory) {
      try {
        setHistory(JSON.parse(savedHistory))
      } catch (e) {
        console.error('Failed to parse history', e)
      }
    }
  }, [])

  useEffect(() => {
    document.documentElement.classList.remove('light', 'dark')
    document.documentElement.classList.add(theme)
    localStorage.setItem('theme', theme)
  }, [theme])

  const toggleTheme = () => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))
  const toggleHistory = () => setShowHistory((h) => !h)

  const addHistory = (expression: string, result: string) => {
    const newHistory = [{ expression, result, timestamp: Date.now() }, ...history].slice(0, 50)
    setHistory(newHistory)
    localStorage.setItem('history', JSON.stringify(newHistory))
  }
  
  const clearHistory = () => {
    setHistory([])
    localStorage.removeItem('history')
  }

  const renderContent = () => {
    switch (activeTab) {
      case 'basic': return <BasicCalculator addHistory={addHistory} />
      case 'scientific': return <ScientificCalculator addHistory={addHistory} />
      case 'graph': return <GraphCalculator />
      case 'unit': return <UnitConverter />
      default: return <BasicCalculator addHistory={addHistory} />
    }
  }

  return (
    <div className="w-full h-full flex flex-col overflow-hidden bg-cover bg-center transition-colors duration-500" 
         style={{ backgroundImage: `url('https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=2564&auto=format&fit=crop')` }}>
      {/* Overlay to ensure readability while keeping the aesthetic background */}
      <div className="absolute inset-0 bg-white/40 dark:bg-black/60 backdrop-blur-3xl -z-10"></div>
      
      <TitleBar />
      
      <div className="flex-1 flex overflow-hidden relative">
        <Sidebar 
          activeTab={activeTab} 
          setActiveTab={setActiveTab} 
          theme={theme} 
          toggleTheme={toggleTheme}
          toggleHistory={toggleHistory}
        />
        
        <main className="flex-1 p-4 md:p-8 overflow-y-auto overflow-x-hidden relative flex justify-center items-center">
          <div className="glass w-full max-w-4xl h-full max-h-[800px] rounded-3xl flex overflow-hidden relative shadow-2xl">
            <div className={`flex-1 transition-all duration-300 ${showHistory ? 'w-2/3 hidden md:block' : 'w-full'}`}>
              {renderContent()}
            </div>
            
            {showHistory && (
              <div className="w-full md:w-1/3 border-l border-[var(--border-color)] bg-black/5 dark:bg-white/5 backdrop-blur-md absolute md:relative right-0 h-full z-20">
                <HistoryPanel history={history} clearHistory={clearHistory} close={() => setShowHistory(false)} />
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  )
}

export default App
