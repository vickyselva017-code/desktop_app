import { useState, useCallback, useEffect } from 'react'
import * as math from 'mathjs'

export function useCalculator(addHistory?: (expr: string, res: string) => void) {
  const [expression, setExpression] = useState('')
  const [result, setResult] = useState('')

  const handleInput = useCallback((value: string) => {
    setExpression((prev) => prev + value)
  }, [])

  const clear = useCallback(() => {
    setExpression('')
    setResult('')
  }, [])

  const deleteLast = useCallback(() => {
    setExpression((prev) => prev.slice(0, -1))
  }, [])

  const calculate = useCallback(() => {
    try {
      if (!expression) return
      // Evaluate expression using mathjs
      const res = math.evaluate(expression)
      const formattedRes = math.format(res, { precision: 14 })
      setResult(formattedRes)
      if (addHistory) {
        addHistory(expression, formattedRes)
      }
    } catch (e) {
      setResult('Error')
    }
  }, [expression, addHistory])

  // Keyboard support
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Allow combinations like Ctrl+C
      if (e.ctrlKey || e.metaKey) return

      const key = e.key
      
      if (/[0-9.]/.test(key)) {
        handleInput(key)
      } else if (['+', '-', '*', '/', '(', ')', '^'].includes(key)) {
        handleInput(key)
      } else if (key === 'Enter' || key === '=') {
        e.preventDefault()
        calculate()
      } else if (key === 'Backspace') {
        deleteLast()
      } else if (key === 'Escape') {
        clear()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [handleInput, calculate, deleteLast, clear])

  return {
    expression,
    result,
    handleInput,
    clear,
    deleteLast,
    calculate,
    setExpression
  }
}
