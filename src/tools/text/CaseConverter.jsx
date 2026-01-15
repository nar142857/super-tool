import { useState, useEffect } from 'react'

function CaseConverter() {
  const [inputText, setInputText] = useState('')
  const [outputText, setOutputText] = useState('')
  const [copySuccess, setCopySuccess] = useState(false)
  const [inputStats, setInputStats] = useState({ chars: 0, words: 0, lines: 0 })
  const [outputStats, setOutputStats] = useState({ chars: 0, words: 0, lines: 0 })
  const [options, setOptions] = useState({
    autoOriginal: false,
    newBoxDisplay: false,
    addSpecialWords: false
  })
  const [customWords, setCustomWords] = useState('')

  // 更新输入文本统计信息
  useEffect(() => {
    const chars = inputText.length
    const words = inputText.trim() ? inputText.trim().split(/\s+/).length : 0
    const lines = inputText ? inputText.split('\n').length : 0
    setInputStats({ chars, words, lines })
  }, [inputText])

  // 更新输出文本统计信息
  useEffect(() => {
    const chars = outputText.length
    const words = outputText.trim() ? outputText.trim().split(/\s+/).length : 0
    const lines = outputText ? outputText.split('\n').length : 0
    setOutputStats({ chars, words, lines })
  }, [outputText])

  // 全部大写
  const handleUppercase = () => {
    const result = inputText.toUpperCase()
    setOutputText(result)
    setCopySuccess(false)
  }

  // 全部小写
  const handleLowercase = () => {
    const result = inputText.toLowerCase()
    setOutputText(result)
    setCopySuccess(false)
  }

  // 首字母大写（保持其他字母小写）
  const handleFirstLetterUppercase = () => {
    const result = inputText
      .split(' ')
      .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
      .join(' ')
    setOutputText(result)
    setCopySuccess(false)
  }

  // 首字母小写（保持其他字母大写）
  const handleFirstLetterLowercase = () => {
    const result = inputText
      .split(' ')
      .map(word => word.charAt(0).toLowerCase() + word.slice(1).toUpperCase())
      .join(' ')
    setOutputText(result)
    setCopySuccess(false)
  }

  // 句子首字母大写
  const handleSentenceCase = () => {
    const result = inputText
      .split(/[.!?]+\s*/)
      .map(sentence => {
        if (sentence.length > 0) {
          return sentence.charAt(0).toUpperCase() + sentence.slice(1).toLowerCase()
        }
        return sentence
      })
      .join('. ')
    setOutputText(result)
    setCopySuccess(false)
  }

  // 标题大小写（Title Case）
  const handleTitleCase = () => {
    const minorWords = ['a', 'an', 'the', 'and', 'but', 'or', 'for', 'nor', 'on', 'at', 'to', 'by', 'in', 'of', 'up', 'as', 'so', 'yet', 'off', 'if', 'per', 'via', 'out']
    
    const result = inputText
      .split(' ')
      .map((word, index, array) => {
        if (index === 0 || index === array.length - 1 || !minorWords.includes(word.toLowerCase())) {
          return word.charAt(0).toUpperCase() + word.slice(1).toLowerCase()
        }
        return word.toLowerCase()
      })
      .join(' ')
    
    setOutputText(result)
    setCopySuccess(false)
  }

  // 空格转下划线
  const handleSpaceToUnderscore = () => {
    const result = inputText.replace(/\s+/g, '_')
    setOutputText(result)
    setCopySuccess(false)
  }

  // 下划线转空格
  const handleUnderscoreToSpace = () => {
    const result = inputText.replace(/_/g, ' ')
    setOutputText(result)
    setCopySuccess(false)
  }

  // 驼峰转下划线
  const handleCamelToUnderscore = () => {
    const result = inputText.replace(/([a-z0-9]|(?=[A-Z]))([A-Z])/g, '$1_$2').toLowerCase()
    setOutputText(result)
    setCopySuccess(false)
  }

  // 空格转中横线
  const handleSpaceToDash = () => {
    const result = inputText.replace(/\s+/g, '-')
    setOutputText(result)
    setCopySuccess(false)
  }

  // 下划线转中横线
  const handleUnderscoreToDash = () => {
    const result = inputText.replace(/_/g, '-')
    setOutputText(result)
    setCopySuccess(false)
  }

  // 中横线转下划线
  const handleDashToUnderscore = () => {
    const result = inputText.replace(/-/g, '_')
    setOutputText(result)
    setCopySuccess(false)
  }

  // 下划线转小数点
  const handleUnderscoreToDot = () => {
    const result = inputText.replace(/_/g, '.')
    setOutputText(result)
    setCopySuccess(false)
  }

  // 小数点转下划线
  const handleDotToUnderscore = () => {
    const result = inputText.replace(/\./g, '_')
    setOutputText(result)
    setCopySuccess(false)
  }

  // 空格转换行
  const handleSpaceToLineBreak = () => {
    const result = inputText.replace(/\s+/g, '\n')
    setOutputText(result)
    setCopySuccess(false)
  }

  // 换行转空格
  const handleLineBreakToSpace = () => {
    const result = inputText.replace(/\n/g, ' ')
    setOutputText(result)
    setCopySuccess(false)
  }

  // 清除符号
  const handleRemoveSymbols = () => {
    const result = inputText.replace(/[^a-zA-Z0-9\s]/g, '')
    setOutputText(result)
    setCopySuccess(false)
  }

  // 清除空格
  const handleRemoveSpaces = () => {
    const result = inputText.replace(/\s+/g, '')
    setOutputText(result)
    setCopySuccess(false)
  }

  // 清除空行
  const handleRemoveEmptyLines = () => {
    const result = inputText.replace(/^\s*\n/gm, '')
    setOutputText(result)
    setCopySuccess(false)
  }

  // 复制结果
  const handleCopy = () => {
    navigator.clipboard.writeText(outputText)
    setCopySuccess(true)
    setTimeout(() => setCopySuccess(false), 2000)
  }

  // 剪切结果
  const handleCut = () => {
    navigator.clipboard.writeText(outputText)
    setInputText(outputText)
    setOutputText('')
    setCopySuccess(true)
    setTimeout(() => setCopySuccess(false), 2000)
  }

  // 清空输入
  const handleClear = () => {
    setInputText('')
    setOutputText('')
    setCopySuccess(false)
  }

  // 交换输入输出
  const handleSwap = () => {
    setInputText(outputText)
    setOutputText(inputText)
    setCopySuccess(false)
  }

  // 更新选项
  const handleOptionChange = (option) => {
    setOptions(prev => ({
      ...prev,
      [option]: !prev[option]
    }))
  }

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-white">英文字母大小写转换器</h2>
      
      <div className="space-y-4">
        {/* 输入输出区域 */}
        <div className="flex flex-col lg:flex-row gap-4">
          {/* 输入区域 */}
          <div className="flex-1">
            <div className="flex justify-between items-center mb-2">
              <label className="block text-gray-400">输入文本</label>
              <div className="text-sm text-gray-500">
                字符: {inputStats.chars} / 5000 | 单词: {inputStats.words} | 行数: {inputStats.lines}
              </div>
            </div>
            <textarea
              value={inputText}
              onChange={(e) => setInputText(e.target.value.slice(0, 5000))}
              placeholder="请把你要转换的内容粘贴在这里..."
              className="w-full h-96 p-4 bg-gray-700 border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 text-white resize-none"
              maxLength={5000}
            />
          </div>

          {/* 输出区域 */}
          <div className="flex-1">
            <div className="flex justify-between items-center mb-2">
              <label className="block text-gray-400">转换结果</label>
              <div className="text-sm text-gray-500">
                字符: {outputStats.chars} | 单词: {outputStats.words} | 行数: {outputStats.lines}
              </div>
            </div>
            <div className="relative">
              <textarea
                value={outputText}
                readOnly
                className="w-full h-96 p-4 bg-gray-700 border border-gray-600 rounded-lg text-white resize-none"
              />
            </div>
          </div>
        </div>

        {/* 主要转换按钮 */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-7 gap-2">
          <button
            onClick={handleUppercase}
            className="bg-green-500 hover:bg-green-600 text-white py-2 px-3 rounded-lg transition-colors text-sm"
            title="将所有字母转换为大写"
          >
            全大写 A8
          </button>
          <button
            onClick={handleLowercase}
            className="bg-green-500 hover:bg-green-600 text-white py-2 px-3 rounded-lg transition-colors text-sm"
            title="将所有字母转换为小写"
          >
            全小写 ab
          </button>
          <button
            onClick={handleFirstLetterUppercase}
            className="bg-green-500 hover:bg-green-600 text-white py-2 px-3 rounded-lg transition-colors text-sm"
            title="首字母大写，其他小写"
          >
            首字母大写 Aa Bb
          </button>
          <button
            onClick={handleFirstLetterLowercase}
            className="bg-green-500 hover:bg-green-600 text-white py-2 px-3 rounded-lg transition-colors text-sm"
            title="首字母小写，其他大写"
          >
            首字母小写 aA Bb
          </button>
          <button
            onClick={handleSentenceCase}
            className="bg-green-500 hover:bg-green-600 text-white py-2 px-3 rounded-lg transition-colors text-sm"
            title="句子首字母大写"
          >
            句子首字母大写
          </button>
          <button
            onClick={handleTitleCase}
            className="bg-green-500 hover:bg-green-600 text-white py-2 px-3 rounded-lg transition-colors text-sm"
            title="标题大小写 Title Case"
          >
            标题大小写 Title Case
          </button>
          <button
            onClick={handleSwap}
            className="bg-gray-600 hover:bg-gray-500 text-white py-2 px-3 rounded-lg transition-colors text-sm"
            title="交换输入输出"
          >
            交换
          </button>
        </div>

        {/* 文本处理按钮 */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2">
          <button
            onClick={handleSpaceToUnderscore}
            className="bg-green-500 hover:bg-green-600 text-white py-2 px-3 rounded-lg transition-colors text-sm"
            title="空格转下划线"
          >
            空格→下划线
          </button>
          <button
            onClick={handleUnderscoreToSpace}
            className="bg-green-500 hover:bg-green-600 text-white py-2 px-3 rounded-lg transition-colors text-sm"
            title="下划线转空格"
          >
            下划线→空格
          </button>
          <button
            onClick={handleCamelToUnderscore}
            className="bg-green-500 hover:bg-green-600 text-white py-2 px-3 rounded-lg transition-colors text-sm"
            title="驼峰转下划线"
          >
            驼峰→下划线
          </button>
          <button
            onClick={handleSpaceToDash}
            className="bg-green-500 hover:bg-green-600 text-white py-2 px-3 rounded-lg transition-colors text-sm"
            title="空格转中横线"
          >
            空格→中横线
          </button>
          <button
            onClick={handleUnderscoreToDash}
            className="bg-green-500 hover:bg-green-600 text-white py-2 px-3 rounded-lg transition-colors text-sm"
            title="下划线转中横线"
          >
            下划线→中横线
          </button>
          <button
            onClick={handleDashToUnderscore}
            className="bg-green-500 hover:bg-green-600 text-white py-2 px-3 rounded-lg transition-colors text-sm"
            title="中横线转下划线"
          >
            中横线→下划线
          </button>
          <button
            onClick={handleUnderscoreToDot}
            className="bg-green-500 hover:bg-green-600 text-white py-2 px-3 rounded-lg transition-colors text-sm"
            title="下划线转小数点"
          >
            下划线→小数点
          </button>
          <button
            onClick={handleDotToUnderscore}
            className="bg-green-500 hover:bg-green-600 text-white py-2 px-3 rounded-lg transition-colors text-sm"
            title="小数点转下划线"
          >
            小数点→下划线
          </button>
          <button
            onClick={handleSpaceToLineBreak}
            className="bg-green-500 hover:bg-green-600 text-white py-2 px-3 rounded-lg transition-colors text-sm"
            title="空格转换行"
          >
            空格→换行
          </button>
          <button
            onClick={handleLineBreakToSpace}
            className="bg-green-500 hover:bg-green-600 text-white py-2 px-3 rounded-lg transition-colors text-sm"
            title="换行转空格"
          >
            换行→空格
          </button>
          <button
            onClick={handleRemoveSymbols}
            className="bg-green-500 hover:bg-green-600 text-white py-2 px-3 rounded-lg transition-colors text-sm"
            title="清除符号"
          >
            清除符号
          </button>
          <button
            onClick={handleRemoveSpaces}
            className="bg-green-500 hover:bg-green-600 text-white py-2 px-3 rounded-lg transition-colors text-sm"
            title="清除空格"
          >
            清除空格
          </button>
          <button
            onClick={handleRemoveEmptyLines}
            className="bg-green-500 hover:bg-green-600 text-white py-2 px-3 rounded-lg transition-colors text-sm"
            title="清除空行"
          >
            清除空行
          </button>
        </div>

        {/* 操作按钮 */}
        <div className="flex flex-wrap gap-2">
          <button
            onClick={handleCopy}
            className="bg-blue-500 hover:bg-blue-600 text-white py-2 px-4 rounded-lg transition-colors"
          >
            {copySuccess ? '已复制' : '复制'}
          </button>
          <button
            onClick={handleCut}
            className="bg-blue-500 hover:bg-blue-600 text-white py-2 px-4 rounded-lg transition-colors"
          >
            剪切
          </button>
          <button
            onClick={handleClear}
            className="bg-red-500 hover:bg-red-600 text-white py-2 px-4 rounded-lg transition-colors"
          >
            清空
          </button>
        </div>

        {/* 自定义词语输入 */}
        <div>
          <div className="flex justify-between items-center mb-2">
            <label className="block text-gray-400">自定义词语（用逗号分隔）</label>
            <div className="text-sm text-gray-500">
              提示：自定义词语仅支持首字母大写、句子首字母大写、标题大小写的转换
            </div>
          </div>
          <textarea
            value={customWords}
            onChange={(e) => setCustomWords(e.target.value)}
            placeholder="在这个文本框输入的单词将保持原来的大小写输出，每个词语用逗号分隔。如：PCS,EVA,QTY,CTNS,CBM,HD,DIY,HDMI,iPhone,USB"
            className="w-full h-24 p-4 bg-gray-700 border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 text-white resize-none"
          />
        </div>

        {/* 提示信息 */}
        <div className="bg-gray-800 rounded-lg p-4 text-gray-400 text-sm">
          <p className="mb-2"><strong>提示：</strong>首字母大写只在英文单词所有字母小写的情况下才有效；句子首字母大写只在逗号、句号的第一个单词有效；标题大小写目前的全大写词语识别还比较少，大家可以反馈提交。</p>
          <p>在这个文本框输入的单词将保持原来的大小写输出，每个词语用逗号分隔。如：PCS,EVA,QTY,CTNS,CBM,HD,DIY,HDMI,iPhone,USB</p>
        </div>
      </div>
    </div>
  )
}

export default CaseConverter
