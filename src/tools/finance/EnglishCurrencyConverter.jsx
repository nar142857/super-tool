import { useState, useEffect } from 'react'

function EnglishCurrencyConverter() {
  const [inputAmount, setInputAmount] = useState('')
  const [currency, setCurrency] = useState('usd')
  const [decimalFormat, setDecimalFormat] = useState('cents')
  const [hyphen, setHyphen] = useState('none')
  const [outputAmount, setOutputAmount] = useState('')
  const [copySuccess, setCopySuccess] = useState(false)

  // 币种映射
  const currencyMap = {
    'usd': 'US DOLLARS',
    'cny': 'CHINESE YUAN',
    'gbp': 'POUNDS STERLING',
    'eur': 'EURO',
    'jpy': 'JAPANESE YEN',
    'hkd': 'HONG KONG DOLLARS'
  }

  // 数字英文映射
  const numberMap = {
    0: 'ZERO',
    1: 'ONE',
    2: 'TWO',
    3: 'THREE',
    4: 'FOUR',
    5: 'FIVE',
    6: 'SIX',
    7: 'SEVEN',
    8: 'EIGHT',
    9: 'NINE',
    10: 'TEN',
    11: 'ELEVEN',
    12: 'TWELVE',
    13: 'THIRTEEN',
    14: 'FOURTEEN',
    15: 'FIFTEEN',
    16: 'SIXTEEN',
    17: 'SEVENTEEN',
    18: 'EIGHTEEN',
    19: 'NINETEEN',
    20: 'TWENTY',
    30: 'THIRTY',
    40: 'FORTY',
    50: 'FIFTY',
    60: 'SIXTY',
    70: 'SEVENTY',
    80: 'EIGHTY',
    90: 'NINETY'
  }

  // 转换数字到英文
  const convertNumberToEnglish = (num) => {
    if (num === 0) return 'ZERO'
    
    let result = ''
    const billions = Math.floor(num / 1000000000)
    const millions = Math.floor((num % 1000000000) / 1000000)
    const thousands = Math.floor((num % 1000000) / 1000)
    const hundreds = num % 1000

    if (billions > 0) {
      result += convertNumberToEnglish(billions) + ' BILLION'
      if (millions > 0 || thousands > 0 || hundreds > 0) result += ' '
    }

    if (millions > 0) {
      result += convertNumberToEnglish(millions) + ' MILLION'
      if (thousands > 0 || hundreds > 0) result += ' '
    }

    if (thousands > 0) {
      result += convertNumberToEnglish(thousands) + ' THOUSAND'
      if (hundreds > 0) result += ' '
    }

    if (hundreds > 0) {
      const hundredsDigit = Math.floor(hundreds / 100)
      const tens = hundreds % 100
      const tensDigit = Math.floor(tens / 10)
      const onesDigit = tens % 10

      if (hundredsDigit > 0) {
        result += numberMap[hundredsDigit] + ' HUNDRED'
        if (tens > 0) result += ' AND '
      }

      if (tens >= 20) {
        result += numberMap[tensDigit * 10]
        if (onesDigit > 0) {
          result += hyphen === 'hyphen' ? '-' : ' '
          result += numberMap[onesDigit]
        }
      } else if (tens > 0) {
        result += numberMap[tens]
      }
    }

    return result
  }

  // 转换金额到英文大写
  const convertToEnglishCurrency = (amount) => {
    const num = parseFloat(amount)
    if (isNaN(num) || num < 0 || num > 999999999999.99) {
      return ''
    }

    const integerPart = Math.floor(num)
    const decimalPart = Math.round((num - integerPart) * 100)

    let result = 'SAY ' + currencyMap[currency] + ' '
    result += convertNumberToEnglish(integerPart)

    if (decimalPart > 0) {
      result += ' AND '
      
      switch (decimalFormat) {
        case 'cents':
          result += 'CENTS '
          if (decimalPart >= 20) {
            const tens = Math.floor(decimalPart / 10) * 10
            const ones = decimalPart % 10
            result += numberMap[tens]
            if (ones > 0) {
              result += hyphen === 'hyphen' ? '-' : ' '
              result += numberMap[ones]
            }
          } else {
            result += numberMap[decimalPart]
          }
          break
        case 'point':
          result += 'POINT '
          const decimalStr = decimalPart.toString().padStart(2, '0')
          result += numberMap[parseInt(decimalStr[0])] + ' '
          result += numberMap[parseInt(decimalStr[1])]
          break
        case 'fraction':
          result += decimalPart + '/100'
          break
      }
    }

    result += ' ONLY'
    return result
  }

  // 监听输入变化，自动转换
  useEffect(() => {
    if (!inputAmount || inputAmount === '0' || inputAmount === '0.0' || inputAmount === '0.00') {
      setOutputAmount('')
      return
    }

    const result = convertToEnglishCurrency(inputAmount)
    setOutputAmount(result)
  }, [inputAmount, currency, decimalFormat, hyphen])

  // 复制结果
  const handleCopy = () => {
    navigator.clipboard.writeText(outputAmount)
    setCopySuccess(true)
    setTimeout(() => setCopySuccess(false), 2000)
  }

  // 清空输入
  const handleClear = () => {
    setInputAmount('')
    setOutputAmount('')
    setCopySuccess(false)
  }

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-white">英文金额大写转换器</h2>
      
      <div className="space-y-4">
        {/* 输入区域 */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-gray-400 mb-2">输入金额</label>
            <input
              type="number"
              min="0"
              step="0.01"
              value={inputAmount}
              onChange={(e) => setInputAmount(e.target.value)}
              placeholder="请输入阿拉伯数字金额..."
              className="w-full p-4 bg-gray-700 border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 text-white"
            />
          </div>

          <div>
            <label className="block text-gray-400 mb-2">选择币种</label>
            <select
              value={currency}
              onChange={(e) => setCurrency(e.target.value)}
              className="w-full p-4 bg-gray-700 border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 text-white"
            >
              <option value="usd">美元 (USD)</option>
              <option value="cny">人民币 (CNY)</option>
              <option value="gbp">英镑 (GBP)</option>
              <option value="eur">欧元 (EUR)</option>
              <option value="jpy">日元 (JPY)</option>
              <option value="hkd">港元 (HKD)</option>
            </select>
          </div>

          <div>
            <label className="block text-gray-400 mb-2">小数表示方式</label>
            <select
              value={decimalFormat}
              onChange={(e) => setDecimalFormat(e.target.value)}
              className="w-full p-4 bg-gray-700 border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 text-white"
            >
              <option value="cents">美分 (CENTS)</option>
              <option value="point">美点 (POINT)</option>
              <option value="fraction">分数 (FRACTION)</option>
            </select>
          </div>

          <div>
            <label className="block text-gray-400 mb-2">连字符</label>
            <select
              value={hyphen}
              onChange={(e) => setHyphen(e.target.value)}
              className="w-full p-4 bg-gray-700 border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 text-white"
            >
              <option value="none">无</option>
              <option value="hyphen">中横线</option>
            </select>
          </div>
        </div>

        {/* 输出区域 */}
        <div>
          <div className="flex justify-between items-center mb-2">
            <label className="block text-gray-400">英文大写金额</label>
            {outputAmount && (
              <button
                onClick={handleCopy}
                className="bg-blue-500 hover:bg-blue-600 text-white py-1.5 px-3 rounded-lg text-sm transition-colors"
              >
                {copySuccess ? '已复制' : '复制'}
              </button>
            )}
          </div>
          <div className="p-4 bg-gray-700 border border-gray-600 rounded-lg min-h-[60px] flex items-center">
            {outputAmount || '转换结果将显示在这里...'}
          </div>
        </div>

        {/* 操作按钮 */}
        <div className="flex flex-wrap gap-2">
          <button
            onClick={handleClear}
            className="bg-red-500 hover:bg-red-600 text-white py-2 px-4 rounded-lg transition-colors"
          >
            清空
          </button>
        </div>

        {/* 英文金额大写规则 */}
        <div className="bg-gray-800 rounded-lg p-4 text-gray-400 text-sm space-y-3">
          <h3 className="text-white font-semibold text-lg mb-2">英文金额大写规则</h3>
          <p>规范英文金额大写格式是：SAY + 币种英文 + 金额英文 + ONLY</p>
          <p>如果金额里面有小数，英文金额大写有3种表达方式:</p>
          <ul className="list-disc pl-5 space-y-1">
            <li><strong>美分表达</strong>：小数点用CENTS表示，如USD888.88用美分表示为 SAY US DOLLARS EIGHT HUNDRED AND EIGHTY-EIGHT AND CENTS EIGHTY-EIGHT ONLY</li>
            <li><strong>美点表达</strong>：小数点用POINT表示，如USD888.88用美点表示为 SAY US DOLLARS EIGHT HUNDRED AND EIGHTY-EIGHT AND POINT EIGHTY-EIGHT ONLY</li>
            <li><strong>分数表达</strong>：就是把小数点后面的两位数字按百分比书写，如USD888.88转换到分数是: SAY US DOLLARS EIGHT HUNDRED AND EIGHTY-EIGHT AND 88/100 ONLY</li>
          </ul>
          <p className="mt-2">常用的币种英文：</p>
          <ul className="list-disc pl-5 space-y-1">
            <li>美元：US DOLLARS</li>
            <li>人民币：CHINESE YUAN</li>
            <li>英镑：POUNDS STERLING</li>
            <li>欧元：EURO</li>
            <li>日元：JAPANESE YEN</li>
            <li>港元：HONG KONG DOLLARS</li>
          </ul>
        </div>
      </div>
    </div>
  )
}

export default EnglishCurrencyConverter