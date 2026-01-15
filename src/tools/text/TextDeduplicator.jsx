import { useState, useEffect } from 'react'

function TextDeduplicator() {
  const [inputText, setInputText] = useState('')
  const [outputText, setOutputText] = useState('')
  const [copySuccess, setCopySuccess] = useState(false)
  const [inputStats, setInputStats] = useState({ chars: 0, words: 0, lines: 0, unique: 0 })
  const [outputStats, setOutputStats] = useState({ chars: 0, words: 0, lines: 0 })
  const [delimiter, setDelimiter] = useState('\n') // 默认按换行符分隔
  const [customDelimiter, setCustomDelimiter] = useState('') // 自定义输入分隔符
  const [outputDelimiter, setOutputDelimiter] = useState('\n') // 默认按换行符输出
  const [customOutputDelimiter, setCustomOutputDelimiter] = useState('') // 自定义输出分隔符

  // 更新输入文本统计信息
  useEffect(() => {
    const chars = inputText.length
    const words = inputText.trim() ? inputText.trim().split(/\s+/).length : 0
    const lines = inputText ? inputText.split('\n').length : 0
    const unique = countUniqueItems(inputText, delimiter)
    setInputStats({ chars, words, lines, unique })
  }, [inputText, delimiter])

  // 更新输出文本统计信息
  useEffect(() => {
    const chars = outputText.length
    const words = outputText.trim() ? outputText.trim().split(/\s+/).length : 0
    const lines = outputText ? outputText.split('\n').length : 0
    setOutputStats({ chars, words, lines })
  }, [outputText])

  // 统计唯一项数量
  const countUniqueItems = (text, delim) => {
    if (!text.trim()) return 0
    const items = text.split(delim).map(item => item.trim()).filter(item => item.length > 0)
    const uniqueItems = new Set(items)
    return uniqueItems.size
  }

  // 执行去重和分隔
  const handleProcess = () => {
    if (!inputText.trim()) {
      setOutputText('')
      return
    }

    // 按指定分隔符拆分文本
    let items = inputText.split(delimiter).map(item => item.trim()).filter(item => item.length > 0)

    // 去重
    const uniqueItems = [...new Set(items)]

    // 按指定输出分隔符连接
    let result = ''
    switch (outputDelimiter) {
      case '\n':
        result = uniqueItems.join('\n')
        break
      case ' ':
        result = uniqueItems.join(' ')
        break
      case ',':
        result = uniqueItems.join(',')
        break
      case ', ': // 逗号加空格
        result = uniqueItems.join(', ')
        break
      case '项目': // 生成数组格式
        result = uniqueItems.map(item => `'${item}'`).join(',')
        break
      default:
        result = uniqueItems.join(outputDelimiter)
    }

    setOutputText(result)
    setCopySuccess(false)
  }

  // 仅替换分隔符（不去重）
  const handleReplaceDelimiter = () => {
    if (!inputText.trim()) {
      setOutputText('')
      return
    }

    // 按指定分隔符拆分文本
    let items = inputText.split(delimiter).map(item => item.trim()).filter(item => item.length > 0)

    // 按指定输出分隔符连接（不去重）
    let result = ''
    switch (outputDelimiter) {
      case '\n':
        result = items.join('\n')
        break
      case ' ':
        result = items.join(' ')
        break
      case ',':
        result = items.join(',')
        break
      case ', ': // 逗号加空格
        result = items.join(', ')
        break
      case '项目': // 生成数组格式
        result = items.map(item => `'${item}'`).join(',')
        break
      default:
        result = items.join(outputDelimiter)
    }

    setOutputText(result)
    setCopySuccess(false)
  }

  // 复制结果
  const handleCopy = () => {
    navigator.clipboard.writeText(outputText)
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

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-white">文本去重分隔工具</h2>
      
      <div className="space-y-4">
        {/* 输入输出区域 */}
        <div className="flex flex-col lg:flex-row gap-4">
          {/* 输入区域 */}
          <div className="flex-1">
            <div className="flex justify-between items-center mb-2">
              <label className="block text-gray-400">输入文本</label>
              <div className="text-sm text-gray-500">
                字符: {inputStats.chars} | 行数: {inputStats.lines} | 唯一项: {inputStats.unique}
              </div>
            </div>
            <textarea
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder="请输入要去重的文本，支持换行符、空格、逗号等分隔符..."
              className="w-full h-96 p-4 bg-gray-700 border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 text-white resize-none"
            />
          </div>

          {/* 输出区域 */}
          <div className="flex-1">
            <div className="flex justify-between items-center mb-2">
              <label className="block text-gray-400">去重结果</label>
              <div className="text-sm text-gray-500">
                字符: {outputStats.chars} | 行数: {outputStats.lines}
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

        {/* 分隔符设置 */}
        <div className="bg-gray-800 rounded-lg p-4 space-y-4">
          {/* 输入分隔符 */}
          <div>
            <label className="block text-gray-400 mb-2">输入分隔符</label>
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => setDelimiter('\n')}
                className={`px-3 py-1.5 rounded-lg text-sm transition-colors ${delimiter === '\n' ? 'bg-green-500 text-white' : 'bg-gray-600 hover:bg-gray-500 text-white'}`}
              >
                换行符
              </button>
              <button
                onClick={() => setDelimiter(' ')}
                className={`px-3 py-1.5 rounded-lg text-sm transition-colors ${delimiter === ' ' ? 'bg-green-500 text-white' : 'bg-gray-600 hover:bg-gray-500 text-white'}`}
              >
                空格
              </button>
              <button
                onClick={() => setDelimiter(',')}
                className={`px-3 py-1.5 rounded-lg text-sm transition-colors ${delimiter === ',' ? 'bg-green-500 text-white' : 'bg-gray-600 hover:bg-gray-500 text-white'}`}
              >
                逗号 ,
              </button>
              <button
                onClick={() => setDelimiter('，')}
                className={`px-3 py-1.5 rounded-lg text-sm transition-colors ${delimiter === '，' ? 'bg-green-500 text-white' : 'bg-gray-600 hover:bg-gray-500 text-white'}`}
              >
                中文逗号 ，
              </button>
              <button
                onClick={() => setDelimiter('/')}
                className={`px-3 py-1.5 rounded-lg text-sm transition-colors ${delimiter === '/' ? 'bg-green-500 text-white' : 'bg-gray-600 hover:bg-gray-500 text-white'}`}
              >
                斜杠 /
              </button>
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  value={customDelimiter}
                  onChange={(e) => setCustomDelimiter(e.target.value)}
                  placeholder="自定义分隔符"
                  className="px-3 py-1.5 bg-gray-700 border border-gray-600 rounded-lg text-sm text-white focus:outline-none focus:ring-2 focus:ring-green-500"
                />
                <button
                  onClick={() => setDelimiter(customDelimiter)}
                  disabled={!customDelimiter}
                  className={`px-3 py-1.5 rounded-lg text-sm transition-colors ${!customDelimiter ? 'bg-gray-700 text-gray-400 cursor-not-allowed' : 'bg-blue-500 hover:bg-blue-600 text-white'}`}
                >
                  应用
                </button>
              </div>
            </div>
          </div>

          {/* 输出分隔符 */}
          <div>
            <label className="block text-gray-400 mb-2">输出分隔符</label>
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => setOutputDelimiter('\n')}
                className={`px-3 py-1.5 rounded-lg text-sm transition-colors ${outputDelimiter === '\n' ? 'bg-green-500 text-white' : 'bg-gray-600 hover:bg-gray-500 text-white'}`}
              >
                换行符
              </button>
              <button
                onClick={() => setOutputDelimiter(' ')}
                className={`px-3 py-1.5 rounded-lg text-sm transition-colors ${outputDelimiter === ' ' ? 'bg-green-500 text-white' : 'bg-gray-600 hover:bg-gray-500 text-white'}`}
              >
                空格
              </button>
              <button
                onClick={() => setOutputDelimiter(',')}
                className={`px-3 py-1.5 rounded-lg text-sm transition-colors ${outputDelimiter === ',' ? 'bg-green-500 text-white' : 'bg-gray-600 hover:bg-gray-500 text-white'}`}
              >
                逗号 ,
              </button>
              <button
                onClick={() => setOutputDelimiter(', ')}
                className={`px-3 py-1.5 rounded-lg text-sm transition-colors ${outputDelimiter === ', ' ? 'bg-green-500 text-white' : 'bg-gray-600 hover:bg-gray-500 text-white'}`}
              >
                逗号加空格 , 
              </button>
              <button
                onClick={() => setOutputDelimiter('项目')}
                className={`px-3 py-1.5 rounded-lg text-sm transition-colors ${outputDelimiter === '项目' ? 'bg-green-500 text-white' : 'bg-gray-600 hover:bg-gray-500 text-white'}`}
              >
                项目格式
              </button>
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  value={customOutputDelimiter}
                  onChange={(e) => setCustomOutputDelimiter(e.target.value)}
                  placeholder="自定义输出分隔符"
                  className="px-3 py-1.5 bg-gray-700 border border-gray-600 rounded-lg text-sm text-white focus:outline-none focus:ring-2 focus:ring-green-500"
                />
                <button
                  onClick={() => setOutputDelimiter(customOutputDelimiter)}
                  disabled={!customOutputDelimiter}
                  className={`px-3 py-1.5 rounded-lg text-sm transition-colors ${!customOutputDelimiter ? 'bg-gray-700 text-gray-400 cursor-not-allowed' : 'bg-blue-500 hover:bg-blue-600 text-white'}`}
                >
                  应用
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* 操作按钮 */}
        <div className="flex flex-wrap gap-2">
          <button
            onClick={handleProcess}
            className="bg-green-500 hover:bg-green-600 text-white py-2 px-4 rounded-lg transition-colors"
          >
            文本去重
          </button>
          <button
            onClick={handleReplaceDelimiter}
            className="bg-green-500 hover:bg-green-600 text-white py-2 px-4 rounded-lg transition-colors"
          >
            替换分隔符
          </button>
          <button
            onClick={handleCopy}
            className="bg-blue-500 hover:bg-blue-600 text-white py-2 px-4 rounded-lg transition-colors"
          >
            {copySuccess ? '已复制' : '复制'}
          </button>
          <button
            onClick={handleSwap}
            className="bg-gray-600 hover:bg-gray-500 text-white py-2 px-4 rounded-lg transition-colors"
          >
            交换
          </button>
          <button
            onClick={handleClear}
            className="bg-red-500 hover:bg-red-600 text-white py-2 px-4 rounded-lg transition-colors"
          >
            清空
          </button>
        </div>

        {/* 相关知识 */}
        <div className="bg-gray-800 rounded-lg p-4 text-gray-400 text-sm">
          <h3 className="text-lg font-semibold text-white mb-2">相关知识</h3>
          <p className="mb-2">本工具支持根据以下符号分隔并去重：</p>
          <ul className="list-disc pl-5 space-y-1">
            <li>换行符 [↵]</li>
            <li>空格 [ ]</li>
            <li>逗号 [,]</li>
            <li>中文逗号 [，]</li>
            <li>斜杠 [/]</li>
          </ul>
          <p className="mt-2">去重后分隔符选择 '项目'，可以用以生成数组格式。如输入 aa bb cc dd，可生成 'aa','bb','cc','dd'。</p>
        </div>
      </div>
    </div>
  )
}

// 统计唯一项数量
function countUniqueItems(text, delimiter) {
  if (!text.trim()) return 0
  const items = text.split(delimiter).map(item => item.trim()).filter(item => item.length > 0)
  const uniqueItems = new Set(items)
  return uniqueItems.size
}

export default TextDeduplicator
