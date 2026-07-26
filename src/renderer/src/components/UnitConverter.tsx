import { useState } from 'react'
import * as math from 'mathjs'

type Category = 'Length' | 'Weight' | 'Temperature' | 'Time'

const CATEGORIES: Record<Category, string[]> = {
  Length: ['m', 'cm', 'mm', 'km', 'inch', 'foot', 'yard', 'mile'],
  Weight: ['kg', 'g', 'mg', 'lb', 'oz'],
  Temperature: ['degC', 'degF', 'K'],
  Time: ['s', 'min', 'h', 'day']
}

export function UnitConverter() {
  const [category, setCategory] = useState<Category>('Length')
  const [fromUnit, setFromUnit] = useState(CATEGORIES['Length'][0])
  const [toUnit, setToUnit] = useState(CATEGORIES['Length'][1])
  const [value, setValue] = useState('1')
  const [result, setResult] = useState('')

  const handleConvert = () => {
    try {
      if (!value || isNaN(Number(value))) {
        setResult('Error')
        return
      }

      // Convert using mathjs
      const num = Number(value)
      const res = math.evaluate(`${num} ${fromUnit} to ${toUnit}`)
      setResult(res.toNumber().toFixed(4))
    } catch (e) {
      setResult('Conversion Error')
    }
  }

  const handleCategoryChange = (newCat: Category) => {
    setCategory(newCat)
    setFromUnit(CATEGORIES[newCat][0])
    setToUnit(CATEGORIES[newCat][1])
    setResult('')
  }

  return (
    <div className="h-full flex flex-col p-6 max-w-lg mx-auto w-full items-center justify-center">
      <div className="w-full bg-white/5 border border-white/10 p-8 rounded-3xl backdrop-blur-sm shadow-xl">
        <h2 className="text-2xl font-bold mb-6 text-center text-primary">Unit Converter</h2>
        
        <div className="flex gap-4 mb-6">
          {(Object.keys(CATEGORIES) as Category[]).map((cat) => (
            <button
              key={cat}
              onClick={() => handleCategoryChange(cat)}
              className={`flex-1 py-2 rounded-lg transition-colors font-medium text-sm
                ${category === cat ? 'bg-primary text-white' : 'bg-white/10 hover:bg-white/20'}
              `}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-4 mb-6">
          <div className="flex-1 flex flex-col">
            <label className="text-sm text-gray-500 mb-2">From</label>
            <input 
              type="number"
              value={value}
              onChange={(e) => setValue(e.target.value)}
              className="bg-black/10 dark:bg-white/10 p-3 rounded-lg border-none outline-none text-xl mb-2"
            />
            <select
              value={fromUnit}
              onChange={(e) => setFromUnit(e.target.value)}
              className="bg-black/10 dark:bg-white/10 p-3 rounded-lg border-none outline-none cursor-pointer"
            >
              {CATEGORIES[category].map(u => <option key={u} value={u} className="text-black">{u}</option>)}
            </select>
          </div>
          
          <div className="text-2xl font-bold text-primary mt-12">=</div>

          <div className="flex-1 flex flex-col">
            <label className="text-sm text-gray-500 mb-2">To</label>
            <div className="bg-black/10 dark:bg-white/10 p-3 rounded-lg border-none outline-none text-xl mb-2 min-h-[52px] flex items-center overflow-hidden">
              {result}
            </div>
            <select
              value={toUnit}
              onChange={(e) => setToUnit(e.target.value)}
              className="bg-black/10 dark:bg-white/10 p-3 rounded-lg border-none outline-none cursor-pointer"
            >
              {CATEGORIES[category].map(u => <option key={u} value={u} className="text-black">{u}</option>)}
            </select>
          </div>
        </div>

        <button 
          onClick={handleConvert}
          className="w-full bg-primary hover:bg-primary-dark text-white p-4 rounded-xl font-bold text-lg transition-colors"
        >
          Convert
        </button>
      </div>
    </div>
  )
}
