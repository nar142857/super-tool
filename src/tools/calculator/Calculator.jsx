import { useState } from 'react'

function Calculator() {
  const [display, setDisplay] = useState('0')
  const [firstOperand, setFirstOperand] = useState(null)
  const [operator, setOperator] = useState(null)
  const [waitingForSecondOperand, setWaitingForSecondOperand] = useState(false)

  const handleDigit = (digit) => {
    if (waitingForSecondOperand) {
      setDisplay(digit)
      setWaitingForSecondOperand(false)
    } else {
      setDisplay(display === '0' ? digit : display + digit)
    }
  }

  const handleOperator = (nextOperator) => {
    const inputValue = parseFloat(display)

    if (firstOperand === null) {
      setFirstOperand(inputValue)
    } else if (operator) {
      const result = calculate(firstOperand, inputValue, operator)
      setDisplay(String(result))
      setFirstOperand(result)
    }

    setWaitingForSecondOperand(true)
    setOperator(nextOperator)
  }

  const calculate = (first, second, operation) => {
    switch (operation) {
      case '+':
        return first + second
      case '-':
        return first - second
      case '*':
        return first * second
      case '/':
        return first / second
      default:
        return second
    }
  }

  const handleEquals = () => {
    const inputValue = parseFloat(display)

    if (firstOperand !== null && operator) {
      const result = calculate(firstOperand, inputValue, operator)
      setDisplay(String(result))
      setFirstOperand(result)
    }

    setOperator(null)
    setWaitingForSecondOperand(true)
  }

  const handleClear = () => {
    setDisplay('0')
    setFirstOperand(null)
    setOperator(null)
    setWaitingForSecondOperand(false)
  }

  const handleDecimal = () => {
    if (waitingForSecondOperand) {
      setDisplay('0.')
      setWaitingForSecondOperand(false)
      return
    }

    if (!display.includes('.')) {
      setDisplay(display + '.')
    }
  }

  return (
    <div className="bg-white rounded-lg shadow p-6 max-w-md mx-auto">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">计算器</h2>
      
      <div className="bg-gray-100 rounded-lg p-4 mb-4 text-right">
        <span className="text-3xl font-mono">{display}</span>
      </div>

      <div className="grid grid-cols-4 gap-2">
        <button 
          onClick={handleClear} 
          className="bg-gray-200 hover:bg-gray-300 py-3 px-4 rounded-lg text-lg font-medium"
        >
          C
        </button>
        <button 
          className="bg-gray-200 hover:bg-gray-300 py-3 px-4 rounded-lg text-lg font-medium"
        >
          +/- 
        </button>
        <button 
          className="bg-gray-200 hover:bg-gray-300 py-3 px-4 rounded-lg text-lg font-medium"
        >
          %
        </button>
        <button 
          onClick={() => handleOperator('/')} 
          className="bg-orange-500 hover:bg-orange-600 text-white py-3 px-4 rounded-lg text-lg font-medium"
        >
          ÷
        </button>

        <button 
          onClick={() => handleDigit('7')} 
          className="bg-gray-100 hover:bg-gray-200 py-3 px-4 rounded-lg text-lg font-medium"
        >
          7
        </button>
        <button 
          onClick={() => handleDigit('8')} 
          className="bg-gray-100 hover:bg-gray-200 py-3 px-4 rounded-lg text-lg font-medium"
        >
          8
        </button>
        <button 
          onClick={() => handleDigit('9')} 
          className="bg-gray-100 hover:bg-gray-200 py-3 px-4 rounded-lg text-lg font-medium"
        >
          9
        </button>
        <button 
          onClick={() => handleOperator('*')} 
          className="bg-orange-500 hover:bg-orange-600 text-white py-3 px-4 rounded-lg text-lg font-medium"
        >
          ×
        </button>

        <button 
          onClick={() => handleDigit('4')} 
          className="bg-gray-100 hover:bg-gray-200 py-3 px-4 rounded-lg text-lg font-medium"
        >
          4
        </button>
        <button 
          onClick={() => handleDigit('5')} 
          className="bg-gray-100 hover:bg-gray-200 py-3 px-4 rounded-lg text-lg font-medium"
        >
          5
        </button>
        <button 
          onClick={() => handleDigit('6')} 
          className="bg-gray-100 hover:bg-gray-200 py-3 px-4 rounded-lg text-lg font-medium"
        >
          6
        </button>
        <button 
          onClick={() => handleOperator('-')} 
          className="bg-orange-500 hover:bg-orange-600 text-white py-3 px-4 rounded-lg text-lg font-medium"
        >
          -
        </button>

        <button 
          onClick={() => handleDigit('1')} 
          className="bg-gray-100 hover:bg-gray-200 py-3 px-4 rounded-lg text-lg font-medium"
        >
          1
        </button>
        <button 
          onClick={() => handleDigit('2')} 
          className="bg-gray-100 hover:bg-gray-200 py-3 px-4 rounded-lg text-lg font-medium"
        >
          2
        </button>
        <button 
          onClick={() => handleDigit('3')} 
          className="bg-gray-100 hover:bg-gray-200 py-3 px-4 rounded-lg text-lg font-medium"
        >
          3
        </button>
        <button 
          onClick={() => handleOperator('+')} 
          className="bg-orange-500 hover:bg-orange-600 text-white py-3 px-4 rounded-lg text-lg font-medium"
        >
          +
        </button>

        <button 
          onClick={() => handleDigit('0')} 
          className="bg-gray-100 hover:bg-gray-200 py-3 px-4 rounded-lg text-lg font-medium col-span-2"
        >
          0
        </button>
        <button 
          onClick={handleDecimal} 
          className="bg-gray-100 hover:bg-gray-200 py-3 px-4 rounded-lg text-lg font-medium"
        >
          .
        </button>
        <button 
          onClick={handleEquals} 
          className="bg-orange-500 hover:bg-orange-600 text-white py-3 px-4 rounded-lg text-lg font-medium"
        >
          =
        </button>
      </div>
    </div>
  )
}

export default Calculator