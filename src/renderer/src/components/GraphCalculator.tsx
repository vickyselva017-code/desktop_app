import { useState, useMemo } from 'react'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
} from 'chart.js'
import { Line } from 'react-chartjs-2'
import * as math from 'mathjs'

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
)

export function GraphCalculator() {
  const [expression, setExpression] = useState('sin(x)')
  const [range] = useState({ min: -10, max: 10, step: 0.1 })
  const [error, setError] = useState('')

  const data = useMemo(() => {
    try {
      const compiled = math.compile(expression)
      const xValues: number[] = []
      const yValues: number[] = []

      for (let x = range.min; x <= range.max; x += range.step) {
        xValues.push(Number(x.toFixed(2)))
        const y = compiled.evaluate({ x })
        yValues.push(y)
      }
      
      setError('')
      
      return {
        labels: xValues,
        datasets: [
          {
            label: `y = ${expression}`,
            data: yValues,
            borderColor: '#8b5cf6',
            backgroundColor: 'rgba(139, 92, 246, 0.5)',
            borderWidth: 2,
            pointRadius: 0,
            tension: 0.4
          }
        ]
      }
    } catch (err) {
      setError('Invalid Expression')
      return { labels: [], datasets: [] }
    }
  }, [expression, range])

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    scales: {
      x: {
        grid: {
          color: 'rgba(255, 255, 255, 0.1)'
        }
      },
      y: {
        grid: {
          color: 'rgba(255, 255, 255, 0.1)'
        }
      }
    },
    plugins: {
      legend: {
        labels: {
          color: 'var(--text-color)'
        }
      }
    }
  }

  return (
    <div className="h-full flex flex-col p-6 w-full">
      <div className="flex gap-4 mb-6">
        <div className="flex-1 flex items-center bg-white/10 rounded-xl px-4 py-2 border border-white/20">
          <span className="text-xl font-medium mr-3 italic text-primary">f(x) =</span>
          <input
            type="text"
            value={expression}
            onChange={(e) => setExpression(e.target.value)}
            className="flex-1 bg-transparent border-none outline-none text-xl"
            placeholder="e.g. sin(x) + x^2"
          />
        </div>
        {error && <div className="text-red-500 flex items-center px-4">{error}</div>}
      </div>

      <div className="flex-1 bg-white/5 rounded-2xl p-4 border border-white/10">
        <Line data={data} options={options} />
      </div>
    </div>
  )
}
