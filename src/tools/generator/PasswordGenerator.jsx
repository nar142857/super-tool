import { useState } from 'react'

function PasswordGenerator() {
  const [password, setPassword] = useState('')
  const [length, setLength] = useState(12)
  const [includeUppercase, setIncludeUppercase] = useState(true)
  const [includeLowercase, setIncludeLowercase] = useState(true)
  const [includeNumbers, setIncludeNumbers] = useState(true)
  const [includeSymbols, setIncludeSymbols] = useState(true)

  const generatePassword = () => {
    const uppercaseChars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'
    const lowercaseChars = 'abcdefghijklmnopqrstuvwxyz'
    const numberChars = '0123456789'
    const symbolChars = '!@#$%^&*()_+-=[]{}|;:,.<>?'

    let allChars = ''
    if (includeUppercase) allChars += uppercaseChars
    if (includeLowercase) allChars += lowercaseChars
    if (includeNumbers) allChars += numberChars
    if (includeSymbols) allChars += symbolChars

    if (allChars.length === 0) {
      setPassword('请至少选择一种字符类型')
      return
    }

    let generatedPassword = ''
    for (let i = 0; i < length; i++) {
      const randomIndex = Math.floor(Math.random() * allChars.length)
      generatedPassword += allChars[randomIndex]
    }

    setPassword(generatedPassword)
  }

  const copyToClipboard = () => {
    if (password && password !== '请至少选择一种字符类型') {
      navigator.clipboard.writeText(password)
        .then(() => {
          alert('密码已复制到剪贴板')
        })
        .catch(err => {
          console.error('复制失败:', err)
        })
    }
  }

  return (
    <div className="bg-white rounded-lg shadow p-6 max-w-md mx-auto">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">密码生成器</h2>

      <div className="mb-6">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          生成的密码
        </label>
        <div className="flex">
          <input
            type="text"
            value={password}
            readOnly
            className="flex-1 bg-gray-100 border border-gray-300 rounded-l-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <button
            onClick={copyToClipboard}
            className="bg-blue-500 text-white px-4 py-2 rounded-r-lg hover:bg-blue-600 transition-colors"
          >
            复制
          </button>
        </div>
      </div>

      <div className="mb-6">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          密码长度: {length}
        </label>
        <input
          type="range"
          min="6"
          max="32"
          value={length}
          onChange={(e) => setLength(parseInt(e.target.value))}
          className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
        />
      </div>

      <div className="space-y-3 mb-6">
        <div className="flex items-center">
          <input
            type="checkbox"
            id="uppercase"
            checked={includeUppercase}
            onChange={(e) => setIncludeUppercase(e.target.checked)}
            className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
          />
          <label htmlFor="uppercase" className="ml-2 block text-sm text-gray-700">
            包含大写字母 (A-Z)
          </label>
        </div>

        <div className="flex items-center">
          <input
            type="checkbox"
            id="lowercase"
            checked={includeLowercase}
            onChange={(e) => setIncludeLowercase(e.target.checked)}
            className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
          />
          <label htmlFor="lowercase" className="ml-2 block text-sm text-gray-700">
            包含小写字母 (a-z)
          </label>
        </div>

        <div className="flex items-center">
          <input
            type="checkbox"
            id="numbers"
            checked={includeNumbers}
            onChange={(e) => setIncludeNumbers(e.target.checked)}
            className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
          />
          <label htmlFor="numbers" className="ml-2 block text-sm text-gray-700">
            包含数字 (0-9)
          </label>
        </div>

        <div className="flex items-center">
          <input
            type="checkbox"
            id="symbols"
            checked={includeSymbols}
            onChange={(e) => setIncludeSymbols(e.target.checked)}
            className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
          />
          <label htmlFor="symbols" className="ml-2 block text-sm text-gray-700">
            包含符号 (!@#$%)
          </label>
        </div>
      </div>

      <button
        onClick={generatePassword}
        className="w-full bg-blue-500 text-white py-3 px-4 rounded-lg hover:bg-blue-600 transition-colors text-lg font-medium"
      >
        生成密码
      </button>
    </div>
  )
}

export default PasswordGenerator