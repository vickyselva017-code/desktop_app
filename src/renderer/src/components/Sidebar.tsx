import { Calculator, FlaskConical, LineChart, Scale, Moon, Sun, History } from 'lucide-react'

type SidebarProps = {
  activeTab: string
  setActiveTab: (tab: string) => void
  theme: 'dark' | 'light'
  toggleTheme: () => void
  toggleHistory: () => void
}

export function Sidebar({ activeTab, setActiveTab, theme, toggleTheme, toggleHistory }: SidebarProps) {
  const tabs = [
    { id: 'basic', icon: <Calculator size={24} />, label: 'Basic' },
    { id: 'scientific', icon: <FlaskConical size={24} />, label: 'Scientific' },
    { id: 'graph', icon: <LineChart size={24} />, label: 'Graph' },
    { id: 'unit', icon: <Scale size={24} />, label: 'Converter' }
  ]

  return (
    <div className="w-20 sm:w-64 h-full flex flex-col justify-between border-r border-[var(--border-color)] bg-[var(--surface-color)]/30 backdrop-blur-sm transition-all">
      <div className="flex flex-col gap-2 p-4 pt-6">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex items-center gap-4 p-3 rounded-xl transition-all duration-300 ${
              activeTab === tab.id
                ? 'bg-primary text-white shadow-lg shadow-primary/30'
                : 'hover:bg-white/10 dark:hover:bg-black/20'
            }`}
            title={tab.label}
          >
            {tab.icon}
            <span className="hidden sm:block font-medium">{tab.label}</span>
          </button>
        ))}
      </div>

      <div className="flex flex-col gap-2 p-4 pb-6">
        <button
          onClick={toggleHistory}
          className="flex items-center gap-4 p-3 rounded-xl transition-all hover:bg-white/10 dark:hover:bg-black/20"
          title="History"
        >
          <History size={24} />
          <span className="hidden sm:block font-medium">History</span>
        </button>
        <button
          onClick={toggleTheme}
          className="flex items-center gap-4 p-3 rounded-xl transition-all hover:bg-white/10 dark:hover:bg-black/20"
          title="Toggle Theme"
        >
          {theme === 'dark' ? <Sun size={24} /> : <Moon size={24} />}
          <span className="hidden sm:block font-medium">
            {theme === 'dark' ? 'Light Mode' : 'Dark Mode'}
          </span>
        </button>
      </div>
    </div>
  )
}
