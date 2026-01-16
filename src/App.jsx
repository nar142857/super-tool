import { useState, useEffect } from 'react'
import Calculator from './tools/calculator/Calculator'
import PasswordGenerator from './tools/generator/PasswordGenerator'
import UnitConverter from './tools/converter/UnitConverter'
import CaseConverter from './tools/text/CaseConverter'
import TextDeduplicator from './tools/text/TextDeduplicator'
import FontChanger from './tools/text/FontChanger'
import WordCounter from './tools/text/WordCounter'
import RMBConverter from './tools/finance/RMBConverter'
import EnglishCurrencyConverter from './tools/finance/EnglishCurrencyConverter'
import HolidaySchedule from './tools/date/HolidaySchedule'
import WorkingDayCalculator from './tools/date/WorkingDayCalculator'
import Stopwatch from './tools/date/Stopwatch'

function App() {
  const [currentDate, setCurrentDate] = useState('')
  const [tools, setTools] = useState([])
  const [searchTerm, setSearchTerm] = useState('')
  const [currentPage, setCurrentPage] = useState('home')
  const [currentTool, setCurrentTool] = useState(null)
  const [selectedCategory, setSelectedCategory] = useState('all')

  useEffect(() => {
    // 获取当前日期
    const now = new Date()
    const options = {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      weekday: 'long'
    }
    setCurrentDate(now.toLocaleDateString('zh-CN', options))

    // 模拟获取工具列表
    const mockTools = [
      {
        id: 'calculator',
        name: '计算器',
        description: '基本计算器工具',
        category: 'calculator',
        icon: '🧮'
      },
      {
        id: 'converter',
        name: '单位转换',
        description: '各种单位之间的转换',
        category: 'converter',
        icon: '🔄'
      },
      {
        id: 'password-generator',
        name: '密码生成器',
        description: '生成安全的随机密码',
        category: 'generator',
        icon: '🔐'
      },
      {
        id: 'case-converter',
        name: '英文字母大小写转换',
        description: '转换英文字母大小写，支持多种格式',
        category: 'text',
        icon: 'Aa'
      },
      {
        id: 'text-deduplicator',
        name: '文本去重分隔工具',
        description: '文本去重并按指定分隔符重新排列',
        category: 'text',
        icon: '🔍'
      },
      {
        id: 'font-changer',
        name: '花体英文转换器',
        description: '将普通英文转换为各种花体字体',
        category: 'text',
        icon: '𝓕𝓸𝓷𝓽'
      },
      {
        id: 'word-counter',
        name: '在线字数统计工具',
        description: '统计文章字数、字符数、汉字数等',
        category: 'text',
        icon: '📊'
      },
      {
        id: 'rmb-converter',
        name: '在线人民币大写转换器',
        description: '把数字金额转换成中文大写',
        category: 'finance',
        icon: '💰'
      },
      {
        id: 'english-currency-converter',
        name: '英文金额大写转换器',
        description: '美元大写英文数字大写',
        category: 'finance',
        icon: '💲'
      },
      {
        id: 'text-formatter',
        name: '文本格式化',
        description: '格式化文本内容',
        category: 'text',
        icon: '📝'
      },
      {
        id: 'base64',
        name: 'Base64编码',
        description: 'Base64编码和解码',
        category: 'converter',
        icon: '🔢'
      },
      {
        id: 'color-picker',
        name: '颜色选择器',
        description: '选择和转换颜色',
        category: 'design',
        icon: '🎨'
      },
      {
        id: 'holiday-schedule',
        name: '2026年放假安排查询',
        description: '查询2026年全年公休放假安排',
        category: 'date',
        icon: '📅'
      },
      {
        id: 'working-day-calculator',
        name: '工作日计算器',
        description: '计算日期段的工作天数或根据工作天数计算结束日期',
        category: 'date',
        icon: '📅'
      },
      {
        id: 'stopwatch',
        name: '在线秒表计时器',
        description: '精确的在线秒表，支持计次和键盘快捷键',
        category: 'date',
        icon: '⏱️'
      }
    ]
    setTools(mockTools)
  }, [])

  // 过滤工具
  const filteredTools = tools.filter(tool => {
    const matchesSearch = tool.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      tool.description.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = selectedCategory === 'all' || tool.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  // 按分类分组工具
  const toolsByCategory = filteredTools.reduce((acc, tool) => {
    if (!acc[tool.category]) {
      acc[tool.category] = []
    }
    acc[tool.category].push(tool)
    return acc
  }, {})

  // 分类名称映射
  const categoryNames = {
    calculator: '计算器',
    converter: '转换工具',
    generator: '生成器',
    text: '文本工具',
    design: '设计工具',
    finance: '财务工具',
    date: '时间日期'
  }

  // 处理工具点击
  const handleToolClick = (toolId) => {
    setCurrentTool(toolId)
    setCurrentPage('tool')
  }

  // 返回首页
  const handleBackToHome = () => {
    setCurrentPage('home')
    setCurrentTool(null)
  }

  // 渲染工具页面
  const renderToolPage = () => {
    switch (currentTool) {
      case 'calculator':
        return <Calculator />
      case 'converter':
        return <UnitConverter />
      case 'password-generator':
        return <PasswordGenerator />
      case 'case-converter':
        return <CaseConverter />
      case 'text-deduplicator':
        return <TextDeduplicator />
      case 'font-changer':
        return <FontChanger />
      case 'word-counter':
        return <WordCounter />
      case 'rmb-converter':
        return <RMBConverter />
      case 'english-currency-converter':
        return <EnglishCurrencyConverter />
      case 'holiday-schedule':
        return <HolidaySchedule />
      case 'working-day-calculator':
        return <WorkingDayCalculator />
      case 'stopwatch':
        return <Stopwatch />
      default:
        return <div className="text-center py-12">工具未找到</div>
    }
  }

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      {/* 导航栏 */}
      <header className="bg-gray-800 shadow">
        <div className="max-w-7xl mx-auto py-4 px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            <div>
              <button
                onClick={handleBackToHome}
                className="text-2xl font-bold text-green-400 hover:text-green-300 transition-colors"
              >
                SuperTool - 实用工具合集
              </button>
              <p className="text-sm text-gray-400 mt-1">
                {currentDate} - 基于 Cloudflare 部署的在线工具
              </p>
            </div>
            {currentPage === 'home' && (
              <div className="w-64">
                <div className="flex">
                  <input
                    type="text"
                    placeholder="搜索工具..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-l-lg focus:outline-none focus:ring-2 focus:ring-green-500 text-white"
                  />
                  <button className="bg-green-500 text-white px-4 py-2 rounded-r-lg hover:bg-green-600 transition-colors">
                    搜索
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* 主要内容 */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex">
        {/* 侧边栏 */}
        {currentPage === 'home' && (
          <aside className="w-64 mr-8">
            <div className="bg-gray-800 rounded-lg shadow p-4 sticky top-8">
              <h2 className="text-xl font-bold mb-6 text-green-400">工具分类</h2>
              <ul className="space-y-2">
                <li>
                  <button
                    onClick={() => setSelectedCategory('all')}
                    className={`w-full text-left px-4 py-2 rounded-lg transition-colors ${selectedCategory === 'all' ? 'bg-green-500 text-white' : 'hover:bg-gray-700'}`}
                  >
                    首页
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => setSelectedCategory('text')}
                    className={`w-full text-left px-4 py-2 rounded-lg transition-colors ${selectedCategory === 'text' ? 'bg-green-500 text-white' : 'hover:bg-gray-700'}`}
                  >
                    文本工具
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => setSelectedCategory('converter')}
                    className={`w-full text-left px-4 py-2 rounded-lg transition-colors ${selectedCategory === 'converter' ? 'bg-green-500 text-white' : 'hover:bg-gray-700'}`}
                  >
                    转换工具
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => setSelectedCategory('calculator')}
                    className={`w-full text-left px-4 py-2 rounded-lg transition-colors ${selectedCategory === 'calculator' ? 'bg-green-500 text-white' : 'hover:bg-gray-700'}`}
                  >
                    计算器
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => setSelectedCategory('generator')}
                    className={`w-full text-left px-4 py-2 rounded-lg transition-colors ${selectedCategory === 'generator' ? 'bg-green-500 text-white' : 'hover:bg-gray-700'}`}
                  >
                    生成器
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => setSelectedCategory('design')}
                    className={`w-full text-left px-4 py-2 rounded-lg transition-colors ${selectedCategory === 'design' ? 'bg-green-500 text-white' : 'hover:bg-gray-700'}`}
                  >
                    设计工具
                  </button>
                </li>
                <li>
                <button
                  onClick={() => setSelectedCategory('finance')}
                  className={`w-full text-left px-4 py-2 rounded-lg transition-colors ${selectedCategory === 'finance' ? 'bg-green-500 text-white' : 'hover:bg-gray-700'}`}
                >
                  财务工具
                </button>
              </li>
              <li>
                <button
                  onClick={() => setSelectedCategory('date')}
                  className={`w-full text-left px-4 py-2 rounded-lg transition-colors ${selectedCategory === 'date' ? 'bg-green-500 text-white' : 'hover:bg-gray-700'}`}
                >
                  时间日期
                </button>
              </li>
            </ul>
            </div>
          </aside>
        )}

        {/* 内容区域 */}
        <main className="flex-1 py-8">
          {currentPage === 'home' ? (
            <>
              {/* 欢迎区域 */}
              <div className="bg-gradient-to-r from-green-500 to-blue-600 rounded-lg p-8 text-white mb-8">
                <h2 className="text-3xl font-bold mb-4">欢迎使用 SuperTool</h2>
                <p className="text-lg">
                  这里提供了各种实用的在线工具，帮助你更高效地完成工作和学习。
                  所有工具都部署在 Cloudflare 边缘节点，确保快速响应。
                </p>
              </div>

              {/* 工具列表 */}
              <div className="mb-12">
                <h2 className="text-2xl font-bold mb-6">{selectedCategory === 'all' ? '所有工具' : categoryNames[selectedCategory] || selectedCategory}</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                  {filteredTools.map(tool => (
                    <div
                      key={tool.id}
                      className="bg-gray-800 rounded-lg shadow p-6 hover:bg-gray-700 transition-colors cursor-pointer border border-gray-700 hover:border-green-500"
                      onClick={() => handleToolClick(tool.id)}
                    >
                      <div className="text-4xl mb-4">{tool.icon}</div>
                      <h4 className="text-lg font-medium text-white mb-2">
                        {tool.name}
                      </h4>
                      <p className="text-gray-400 mb-4">{tool.description}</p>
                      <button className="bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600 transition-colors w-full">
                        使用工具
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </>
          ) : (
            <div className="mb-12">
              <button
                onClick={handleBackToHome}
                className="mb-6 bg-gray-800 text-white px-4 py-2 rounded-lg hover:bg-gray-700 transition-colors border border-gray-700"
              >
                ← 返回首页
              </button>
              <div className="bg-gray-800 rounded-lg shadow p-6">
                {renderToolPage()}
              </div>
            </div>
          )}
        </main>
      </div>

      {/* 页脚 */}
      <footer className="bg-gray-800 text-white py-8 mt-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <h3 className="text-lg font-semibold mb-4 text-green-400">SuperTool</h3>
              <p className="text-gray-400">
                基于 Cloudflare 部署的实用工具合集，提供各种在线工具服务。
              </p>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-4 text-green-400">快速链接</h3>
              <ul className="space-y-2">
                <li><a href="#" className="text-gray-400 hover:text-white" onClick={(e) => { e.preventDefault(); handleBackToHome(); }}>首页</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white" onClick={(e) => { e.preventDefault(); handleBackToHome(); }}>所有工具</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white">关于我们</a></li>
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-4 text-green-400">联系我们</h3>
              <p className="text-gray-400">
                如有问题或建议，欢迎联系我们。
              </p>
            </div>
          </div>
          <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-400">
            <p>© {new Date().getFullYear()} SuperTool. 保留所有权利。</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App