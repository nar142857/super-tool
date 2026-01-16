import { useState, useEffect } from 'react'

function RMBConverter() {
  const [inputAmount, setInputAmount] = useState('')
  const [outputAmount, setOutputAmount] = useState('')
  const [copySuccess, setCopySuccess] = useState(false)

  // 人民币大写转换函数
  const convertToChinese = (amount) => {
    // 验证输入是否为有效的数字
    const num = parseFloat(amount)
    if (isNaN(num) || num < 0 || num > 999999999999.99) {
      return ''
    }

    // 定义大写数字
    const chineseNums = ['零', '壹', '贰', '叁', '肆', '伍', '陆', '柒', '捌', '玖']
    // 定义单位
    const integerUnits = ['', '拾', '佰', '仟', '万', '拾', '佰', '仟', '亿', '拾', '佰', '仟']
    const decimalUnits = ['角', '分']

    // 分割整数和小数部分
    const amountStr = num.toFixed(2)
    const [integerPart, decimalPart] = amountStr.split('.')
    const integerDigits = integerPart.split('').map(Number)
    const decimalDigits = decimalPart.split('').map(Number)

    // 转换整数部分
    let chineseInteger = ''
    let zeroFlag = false

    for (let i = 0; i < integerDigits.length; i++) {
      const digit = integerDigits[i]
      const unitIndex = integerDigits.length - i - 1
      
      if (digit === 0) {
        zeroFlag = true
      } else {
        if (zeroFlag) {
          chineseInteger += chineseNums[0]
          zeroFlag = false
        }
        chineseInteger += chineseNums[digit] + integerUnits[unitIndex]
      }
    }

    // 转换小数部分
    let chineseDecimal = ''
    if (decimalDigits[0] !== 0 || decimalDigits[1] !== 0) {
      if (decimalDigits[0] !== 0) {
        chineseDecimal += chineseNums[decimalDigits[0]] + decimalUnits[0]
      }
      if (decimalDigits[1] !== 0) {
        chineseDecimal += chineseNums[decimalDigits[1]] + decimalUnits[1]
      }
    } else {
      chineseDecimal += '整'
    }

    // 组合结果
    let result = '人民币'
    if (chineseInteger === '') {
      result += chineseNums[0] + '元'
    } else {
      result += chineseInteger + '元'
    }
    result += chineseDecimal

    return result
  }

  // 监听输入变化，自动转换
  useEffect(() => {
    if (!inputAmount || inputAmount === '0' || inputAmount === '0.0' || inputAmount === '0.00') {
      setOutputAmount('')
      return
    }

    const result = convertToChinese(inputAmount)
    setOutputAmount(result)
  }, [inputAmount])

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
      <h2 className="text-2xl font-bold text-white">在线人民币大写转换器</h2>
      
      <div className="space-y-4">
        {/* 输入区域 */}
        <div className="grid grid-cols-1 gap-4">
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

          {/* 输出区域 */}
          <div>
            <div className="flex justify-between items-center mb-2">
              <label className="block text-gray-400">大写金额</label>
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

        {/* 人民币大写注意事项 */}
        <div className="bg-gray-800 rounded-lg p-4 text-gray-400 text-sm space-y-3">
          <h3 className="text-white font-semibold text-lg mb-2">人民币大写数字注意事项</h3>
          <p>中文大写金额数字应用正楷或行书填写，如壹(壹)、贰(贰)、叁、肆(肆)、伍(伍)、陆(陆)、柒、捌、玖、拾、佰、仟、万(万)、亿、元、角、分、零、整(正)等字样。不得用一、二(两)、三、四、五、六、七、八、九、十、念、毛、另(或0)填写，不得自造简化字。如果金额数字书写中使用繁体字，如贰、陆、亿、万、圆的，也应受理。</p>
          <div className="space-y-2 mt-3">
            <p className="font-semibold text-white">一、中文大写金额数字到"元"为止的，在"元"之后，应写"整"(或"正")字，在"角"之后，可以不写"整"(或"正")字。大写金额数字有"分"的，"分"后面不写"整"(或"正")字。</p>
            <p className="font-semibold text-white">二、中文大写金额数字前应标明"人民币"字样，大写金额数字有"分"的，"分"后面不写"整"(或"正")字。</p>
            <p className="font-semibold text-white">三、中文大写金额数字前应标明"人民币"字样，大写金额数字应紧接"人民币"字样填写，不得留有空白。大写金额数字前未印"人民币"字样的，应加填"人民币"三字。</p>
            <p className="font-semibold text-white">四、阿拉伯数字小写金额数字中有"0"时，中文大写应按照汉语语言规律、金额数字构成和防止涂改的要求进行书写。</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default RMBConverter