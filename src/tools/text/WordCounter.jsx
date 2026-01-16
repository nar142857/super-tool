import { useState, useEffect } from 'react'

function WordCounter() {
  const [inputText, setInputText] = useState('')
  const [stats, setStats] = useState({
    totalWords: 0,
    totalCharsUtf8: 0,
    totalCharsGbk: 0,
    chineseChars: 0,
    chineseSymbols: 0,
    foreignLetters: 0,
    foreignWords: 0,
    foreignSymbols: 0,
    numbers: 0
  })

  // 计算字数统计
  useEffect(() => {
    if (!inputText) {
      setStats({
        totalWords: 0,
        totalCharsUtf8: 0,
        totalCharsGbk: 0,
        chineseChars: 0,
        chineseSymbols: 0,
        foreignLetters: 0,
        foreignWords: 0,
        foreignSymbols: 0,
        numbers: 0
      })
      return
    }

    // 总字符数 (UTF-8)
    const totalCharsUtf8 = inputText.length

    // 总字符数 (GBK) - 估计值：中文占2字节，其他占1字节
    const chineseCharMatches = inputText.match(/[\u4e00-\u9fa5]/g)
    const totalCharsGbk = totalCharsUtf8 + (chineseCharMatches ? chineseCharMatches.length : 0)

    // 总汉字数
    const chineseChars = chineseCharMatches ? chineseCharMatches.length : 0

    // 汉字符号
    const chineseSymbolsMatches = inputText.match(/[，。；：？！“”‘’（）【】《》、]/g)
    const chineseSymbols = chineseSymbolsMatches ? chineseSymbolsMatches.length : 0

    // 外文字母
    const foreignLettersMatches = inputText.match(/[a-zA-Z]/g)
    const foreignLetters = foreignLettersMatches ? foreignLettersMatches.length : 0

    // 外文单词
    const foreignWords = inputText.trim() ? inputText.trim().split(/\s+/).length : 0

    // 外文符号
    const foreignSymbolsMatches = inputText.match(/[.,;:\?!"'()\[\]<>]/g)
    const foreignSymbols = foreignSymbolsMatches ? foreignSymbolsMatches.length : 0

    // 数字
    const numbersMatches = inputText.match(/\d/g)
    const numbers = numbersMatches ? numbersMatches.length : 0

    // 总字数 - 类似Word的统计规则：英文单词、连续符号等都作为一个字统计
    let totalWords = 0
    
    // 匹配中文汉字和中文符号
    const chineseMatches = inputText.match(/[\u4e00-\u9fa5，。；：？！“”‘’（）【】《》、]/g)
    totalWords += chineseMatches ? chineseMatches.length : 0
    
    // 匹配英文单词
    const foreignWordMatches = inputText.match(/[a-zA-Z]+/g)
    totalWords += foreignWordMatches ? foreignWordMatches.length : 0
    
    // 匹配数字
    const numberMatches = inputText.match(/\d+/g)
    totalWords += numberMatches ? numberMatches.length : 0
    
    // 匹配外文符号（排除中文符号和空格）
    const foreignSymbolMatches = inputText.match(/[.,;:\?!"'()\[\]<>]/g)
    totalWords += foreignSymbolMatches ? foreignSymbolMatches.length : 0
    
    // 如果文本为空，总字数为0
    if (inputText.trim() === '') {
      totalWords = 0
    }

    setStats({
      totalWords,
      totalCharsUtf8,
      totalCharsGbk,
      chineseChars,
      chineseSymbols,
      foreignLetters,
      foreignWords,
      foreignSymbols,
      numbers
    })
  }, [inputText])

  // 清空输入
  const handleClear = () => {
    setInputText('')
  }

  // 复制结果
  const handleCopy = () => {
    const resultText = `总字数: ${stats.totalWords}\n总字符数(UTF-8): ${stats.totalCharsUtf8}\n总字符数(GBK): ${stats.totalCharsGbk}\n总汉字数: ${stats.chineseChars}\n汉字符号: ${stats.chineseSymbols}\n外文字母: ${stats.foreignLetters}\n外文单词: ${stats.foreignWords}\n外文符号: ${stats.foreignSymbols}\n数字: ${stats.numbers}`
    navigator.clipboard.writeText(resultText)
    // 可以添加复制成功提示
  }

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-white">在线字数统计工具</h2>
      
      <div className="space-y-4">
        {/* 输入区域 */}
        <div>
          <textarea
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            placeholder="请输入要统计的文本..."
            className="w-full h-48 p-4 bg-gray-700 border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 text-white resize-none"
          />
        </div>

        {/* 操作按钮 */}
        <div className="flex flex-wrap gap-2">
          <button
            onClick={handleClear}
            className="bg-red-500 hover:bg-red-600 text-white py-2 px-4 rounded-lg transition-colors"
          >
            清空
          </button>
          <button
            onClick={handleCopy}
            className="bg-blue-500 hover:bg-blue-600 text-white py-2 px-4 rounded-lg transition-colors"
          >
            复制结果
          </button>
        </div>

        {/* 统计结果表格 */}
        <div className="bg-gray-800 rounded-lg p-4">
          <h3 className="text-lg font-semibold text-white mb-4">统计结果</h3>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="border-b border-gray-700">
                  <th className="text-left py-2 px-4 text-gray-400">项目</th>
                  <th className="text-right py-2 px-4 text-gray-400">数量</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-700">
                  <td className="py-2 px-4">总字数</td>
                  <td className="text-right py-2 px-4 font-medium text-white">{stats.totalWords}</td>
                </tr>
                <tr className="border-b border-gray-700">
                  <td className="py-2 px-4">总字符数(UTF-8)</td>
                  <td className="text-right py-2 px-4 font-medium text-white">{stats.totalCharsUtf8}</td>
                </tr>
                <tr className="border-b border-gray-700">
                  <td className="py-2 px-4">总字符数(GBK)</td>
                  <td className="text-right py-2 px-4 font-medium text-white">{stats.totalCharsGbk}</td>
                </tr>
                <tr className="border-b border-gray-700">
                  <td className="py-2 px-4">总汉字数</td>
                  <td className="text-right py-2 px-4 font-medium text-white">{stats.chineseChars}</td>
                </tr>
                <tr className="border-b border-gray-700">
                  <td className="py-2 px-4">汉字符号</td>
                  <td className="text-right py-2 px-4 font-medium text-white">{stats.chineseSymbols}</td>
                </tr>
                <tr className="border-b border-gray-700">
                  <td className="py-2 px-4">外文字母</td>
                  <td className="text-right py-2 px-4 font-medium text-white">{stats.foreignLetters}</td>
                </tr>
                <tr className="border-b border-gray-700">
                  <td className="py-2 px-4">外文单词</td>
                  <td className="text-right py-2 px-4 font-medium text-white">{stats.foreignWords}</td>
                </tr>
                <tr className="border-b border-gray-700">
                  <td className="py-2 px-4">外文符号</td>
                  <td className="text-right py-2 px-4 font-medium text-white">{stats.foreignSymbols}</td>
                </tr>
                <tr>
                  <td className="py-2 px-4">数字</td>
                  <td className="text-right py-2 px-4 font-medium text-white">{stats.numbers}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* 工具说明 */}
        <div className="bg-gray-800 rounded-lg p-4 text-gray-400 text-sm">
          <h3 className="text-white font-semibold mb-2">工具说明</h3>
          <p>本工具的“总字数”无限接近“Word”软件中的统计规则，英文单词、连续符号等都作为一个字统计。“总字符数”同时提供两种编码的统计。</p>
        </div>
      </div>
    </div>
  )
}

export default WordCounter