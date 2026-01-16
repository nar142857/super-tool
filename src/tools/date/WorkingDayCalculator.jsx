import { useState, useEffect } from 'react'

// 获取星期几的中文名称
const getDayName = (dateStr) => {
  const date = new Date(dateStr)
  const days = ['周日', '周一', '周二', '周三', '周四', '周五', '周六']
  return days[date.getDay()]
}

// 2026年节假日数据
const holidayData = [
  { date: '2026-01-01', type: '放假', name: '元旦', paid: true },
  { date: '2026-01-02', type: '放假', name: '元旦', paid: false },
  { date: '2026-01-03', type: '放假', name: '元旦', paid: false },
  { date: '2026-01-04', type: '上班', name: '元旦后补班', paid: true },
  { date: '2026-02-14', type: '上班', name: '春节前补班', paid: true },
  { date: '2026-02-15', type: '放假', name: '农历廿八', paid: false },
  { date: '2026-02-16', type: '放假', name: '农历除夕', paid: true },
  { date: '2026-02-17', type: '放假', name: '春节初一', paid: true },
  { date: '2026-02-18', type: '放假', name: '春节初二', paid: true },
  { date: '2026-02-19', type: '放假', name: '春节初三', paid: true },
  { date: '2026-02-20', type: '放假', name: '春节初四', paid: false },
  { date: '2026-02-21', type: '放假', name: '春节初五', paid: false },
  { date: '2026-02-22', type: '放假', name: '春节初六', paid: false },
  { date: '2026-02-23', type: '放假', name: '春节初七', paid: false },
  { date: '2026-02-28', type: '上班', name: '春节后补班', paid: true },
  { date: '2026-04-04', type: '放假', name: '清明节', paid: true },
  { date: '2026-04-05', type: '放假', name: '清明节', paid: false },
  { date: '2026-04-06', type: '放假', name: '清明节', paid: false },
  { date: '2026-05-01', type: '放假', name: '劳动节', paid: true },
  { date: '2026-05-02', type: '放假', name: '劳动节', paid: true },
  { date: '2026-05-03', type: '放假', name: '劳动节', paid: false },
  { date: '2026-05-04', type: '放假', name: '劳动节', paid: false },
  { date: '2026-05-05', type: '放假', name: '劳动节', paid: false },
  { date: '2026-05-09', type: '上班', name: '劳动节后补班', paid: true },
  { date: '2026-06-19', type: '放假', name: '端午节', paid: true },
  { date: '2026-06-20', type: '放假', name: '端午节', paid: false },
  { date: '2026-06-21', type: '放假', name: '端午节', paid: false },
  { date: '2026-09-20', type: '上班', name: '中秋节前补班', paid: true },
  { date: '2026-09-25', type: '放假', name: '中秋节', paid: true },
  { date: '2026-09-26', type: '放假', name: '中秋节', paid: false },
  { date: '2026-09-27', type: '放假', name: '中秋节', paid: false },
  { date: '2026-10-01', type: '放假', name: '国庆节', paid: true },
  { date: '2026-10-02', type: '放假', name: '国庆节', paid: true },
  { date: '2026-10-03', type: '放假', name: '国庆节', paid: true },
  { date: '2026-10-04', type: '放假', name: '国庆节', paid: false },
  { date: '2026-10-05', type: '放假', name: '国庆节', paid: false },
  { date: '2026-10-06', type: '放假', name: '国庆节', paid: false },
  { date: '2026-10-07', type: '放假', name: '国庆节', paid: false },
  { date: '2026-10-10', type: '上班', name: '国庆节后补班', paid: true }
]

// 2025年节假日数据
const holidayData2025 = [
  { date: '2025-01-01', type: '放假', name: '元旦', paid: true },
  { date: '2025-01-02', type: '放假', name: '元旦', paid: false },
  { date: '2025-01-03', type: '放假', name: '元旦', paid: false },
  { date: '2025-02-08', type: '上班', name: '春节前补班', paid: true },
  { date: '2025-02-09', type: '放假', name: '春节', paid: false },
  { date: '2025-02-10', type: '放假', name: '春节初一', paid: true },
  { date: '2025-02-11', type: '放假', name: '春节初二', paid: true },
  { date: '2025-02-12', type: '放假', name: '春节初三', paid: true },
  { date: '2025-02-13', type: '放假', name: '春节初四', paid: false },
  { date: '2025-02-14', type: '放假', name: '春节初五', paid: false },
  { date: '2025-02-15', type: '放假', name: '春节初六', paid: false },
  { date: '2025-02-16', type: '上班', name: '春节后补班', paid: true },
  { date: '2025-04-04', type: '放假', name: '清明节', paid: true },
  { date: '2025-04-05', type: '放假', name: '清明节', paid: false },
  { date: '2025-04-06', type: '放假', name: '清明节', paid: false },
  { date: '2025-05-01', type: '放假', name: '劳动节', paid: true },
  { date: '2025-05-02', type: '放假', name: '劳动节', paid: true },
  { date: '2025-05-03', type: '放假', name: '劳动节', paid: false },
  { date: '2025-05-04', type: '放假', name: '劳动节', paid: false },
  { date: '2025-05-05', type: '放假', name: '劳动节', paid: false },
  { date: '2025-05-10', type: '上班', name: '劳动节后补班', paid: true },
  { date: '2025-06-01', type: '放假', name: '端午节', paid: true },
  { date: '2025-06-02', type: '放假', name: '端午节', paid: false },
  { date: '2025-06-03', type: '放假', name: '端午节', paid: false },
  { date: '2025-09-13', type: '上班', name: '中秋节前补班', paid: true },
  { date: '2025-09-14', type: '放假', name: '中秋节', paid: true },
  { date: '2025-09-15', type: '放假', name: '中秋节', paid: false },
  { date: '2025-09-16', type: '放假', name: '中秋节', paid: false },
  { date: '2025-10-01', type: '放假', name: '国庆节', paid: true },
  { date: '2025-10-02', type: '放假', name: '国庆节', paid: true },
  { date: '2025-10-03', type: '放假', name: '国庆节', paid: true },
  { date: '2025-10-04', type: '放假', name: '国庆节', paid: false },
  { date: '2025-10-05', type: '放假', name: '国庆节', paid: false },
  { date: '2025-10-06', type: '放假', name: '国庆节', paid: false },
  { date: '2025-10-07', type: '放假', name: '国庆节', paid: false },
  { date: '2025-10-11', type: '上班', name: '国庆节后补班', paid: true }
]

// 合并所有节假日数据
const allHolidays = [...holidayData, ...holidayData2025]

function WorkingDayCalculator() {
  // 状态管理
  const [startDate, setStartDate] = useState('')
  const [endDate, setEndDate] = useState('')
  const [workDays, setWorkDays] = useState(0)
  const [result, setResult] = useState(null)
  const [calculationType, setCalculationType] = useState('period') // period: 时段→工作天数, days: 工作天数→日期

  // 监听日期变化，自动计算工作天数
  useEffect(() => {
    if (calculationType === 'period' && startDate && endDate) {
      calculateWorkDays()
    }
  }, [startDate, endDate, calculationType])

  // 检查是否为工作日
  const isWorkingDay = (dateStr) => {
    // 检查是否在节假日列表中
    const holiday = allHolidays.find(item => item.date === dateStr)
    if (holiday) {
      return holiday.type === '上班'
    }
    
    // 否则检查是否为周末
    const date = new Date(dateStr)
    const day = date.getDay()
    return day !== 0 && day !== 6 // 0是周日，6是周六
  }

  // 计算两个日期之间的详细工作天数信息
  const calculateWorkDays = () => {
    if (!startDate || !endDate) {
      alert('请选择开始日期和结束日期')
      return
    }

    const start = new Date(startDate)
    const end = new Date(endDate)

    if (start > end) {
      alert('开始日期不能晚于结束日期')
      return
    }

    // 初始化统计数据
    let workDaysCount = 0
    let totalDays = 0
    let weekendDays = 0
    let holidayDays = 0
    let workAdjustDays = 0
    let paidHolidays = 0
    let payDays = 0

    // 初始化日期列表
    const weekendList = []
    const holidayList = []
    const workAdjustList = []

    const current = new Date(start)

    while (current <= end) {
      totalDays++
      const dateStr = current.toISOString().split('T')[0]
      const holiday = allHolidays.find(item => item.date === dateStr)
      const dayOfWeek = current.getDay()
      const isWeekend = dayOfWeek === 0 || dayOfWeek === 6
      
      if (holiday) {
        if (holiday.type === '放假') {
          holidayDays++
          holidayList.push({
            date: dateStr,
            name: holiday.name,
            day: getDayName(dateStr),
            paid: holiday.paid
          })
          if (holiday.paid) {
            paidHolidays++
            payDays++
          }
        } else {
          workAdjustDays++
          workAdjustList.push({
            date: dateStr,
            name: holiday.name,
            day: getDayName(dateStr)
          })
          workDaysCount++
          payDays++
        }
      } else if (isWeekend) {
        weekendDays++
        weekendList.push({
          date: dateStr,
          day: getDayName(dateStr)
        })
      } else {
        workDaysCount++
        payDays++
      }

      current.setDate(current.getDate() + 1)
    }

    // 计算最终的计薪天数（工作日+带薪假期）
    payDays = workDaysCount + paidHolidays

    setResult({
      type: 'period',
      startDate,
      endDate,
      workDays: workDaysCount,
      totalDays,
      weekendDays,
      holidayDays,
      workAdjustDays,
      paidHolidays,
      payDays,
      weekendList,
      holidayList,
      workAdjustList
    })
  }

  // 根据开始日期和工作天数计算结束日期
  const calculateEndDate = () => {
    if (!startDate || !workDays || workDays <= 0) {
      alert('请选择开始日期并输入有效的工作天数')
      return
    }

    const start = new Date(startDate)
    const days = parseInt(workDays)
    let count = 0
    const current = new Date(start)

    while (count < days) {
      if (isWorkingDay(current.toISOString().split('T')[0])) {
        count++
      }
      if (count < days) {
        current.setDate(current.getDate() + 1)
      }
    }

    setResult({
      type: 'days',
      startDate,
      workDays: days,
      endDate: current.toISOString().split('T')[0]
    })
  }

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-white">工作日计算器</h2>
      
      <div className="bg-gray-800 rounded-lg p-6 space-y-6">
        {/* 计算类型切换 */}
        <div className="flex space-x-4">
          <button
            onClick={() => setCalculationType('period')}
            className={`px-6 py-3 rounded-lg transition-colors ${calculationType === 'period' ? 'bg-green-500 text-white' : 'bg-gray-700 text-white hover:bg-gray-600'}`}
          >
            时段 → 工作天数
          </button>
          <button
            onClick={() => setCalculationType('days')}
            className={`px-6 py-3 rounded-lg transition-colors ${calculationType === 'days' ? 'bg-green-500 text-white' : 'bg-gray-700 text-white hover:bg-gray-600'}`}
          >
            工作天数 → 日期
          </button>
        </div>

        {/* 快捷时间范围按钮 */}
        {calculationType === 'period' && (
          <div className="flex space-x-2 mb-4">
            <button
              onClick={() => {
                const now = new Date()
                // 上月
                const year = now.getFullYear()
                const month = now.getMonth()
                let lastMonthYear = year
                let lastMonthMonth = month - 1
                if (lastMonthMonth < 0) {
                  lastMonthYear = year - 1
                  lastMonthMonth = 11
                }
                // 上月第一天
                const startDateStr = `${lastMonthYear}-${String(lastMonthMonth + 1).padStart(2, '0')}-01`
                // 上月最后一天
                const lastDay = new Date(lastMonthYear, lastMonthMonth + 1, 0).getDate()
                const endDateStr = `${lastMonthYear}-${String(lastMonthMonth + 1).padStart(2, '0')}-${String(lastDay).padStart(2, '0')}`
                setStartDate(startDateStr)
                setEndDate(endDateStr)
              }}
              className="px-4 py-2 bg-gray-700 text-white rounded-lg hover:bg-gray-600 transition-colors"
            >
              上月
            </button>
            <button
              onClick={() => {
                const now = new Date()
                // 本月
                const year = now.getFullYear()
                const month = now.getMonth()
                // 本月第一天
                const startDateStr = `${year}-${String(month + 1).padStart(2, '0')}-01`
                // 本月最后一天
                const lastDay = new Date(year, month + 1, 0).getDate()
                const endDateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(lastDay).padStart(2, '0')}`
                setStartDate(startDateStr)
                setEndDate(endDateStr)
              }}
              className="px-4 py-2 bg-gray-700 text-white rounded-lg hover:bg-gray-600 transition-colors"
            >
              本月
            </button>
            <button
              onClick={() => {
                const now = new Date()
                // 下月
                const year = now.getFullYear()
                const month = now.getMonth()
                let nextMonthYear = year
                let nextMonthMonth = month + 1
                if (nextMonthMonth > 11) {
                  nextMonthYear = year + 1
                  nextMonthMonth = 0
                }
                // 下月第一天
                const startDateStr = `${nextMonthYear}-${String(nextMonthMonth + 1).padStart(2, '0')}-01`
                // 下月最后一天
                const lastDay = new Date(nextMonthYear, nextMonthMonth + 1, 0).getDate()
                const endDateStr = `${nextMonthYear}-${String(nextMonthMonth + 1).padStart(2, '0')}-${String(lastDay).padStart(2, '0')}`
                setStartDate(startDateStr)
                setEndDate(endDateStr)
              }}
              className="px-4 py-2 bg-gray-700 text-white rounded-lg hover:bg-gray-600 transition-colors"
            >
              下月
            </button>
          </div>
        )}

        {/* 输入区域 */}
        <div className="space-y-4">
          {calculationType === 'period' ? (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-gray-400 mb-2">开始日期</label>
                  <input
                    type="date"
                    value={startDate}
                    onChange={(e) => setStartDate(e.target.value)}
                    className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 text-white"
                    min="2018-01-01"
                    max="2026-12-31"
                  />
                </div>
                <div>
                  <label className="block text-gray-400 mb-2">结束日期</label>
                  <input
                    type="date"
                    value={endDate}
                    onChange={(e) => setEndDate(e.target.value)}
                    className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 text-white"
                    min="2018-01-01"
                    max="2026-12-31"
                  />
                </div>
              </div>
              <button
                onClick={calculateWorkDays}
                className="w-full bg-green-500 text-white py-3 rounded-lg hover:bg-green-600 transition-colors"
              >
                计算工作天数
              </button>
            </>
          ) : (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-gray-400 mb-2">开始日期</label>
                  <input
                    type="date"
                    value={startDate}
                    onChange={(e) => setStartDate(e.target.value)}
                    className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 text-white"
                    min="2018-01-01"
                    max="2026-12-31"
                  />
                </div>
                <div>
                  <label className="block text-gray-400 mb-2">工作天数</label>
                  <input
                    type="number"
                    value={workDays}
                    onChange={(e) => setWorkDays(e.target.value)}
                    className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 text-white"
                    min="1"
                    placeholder="请输入工作天数"
                  />
                </div>
              </div>
              <button
                onClick={calculateEndDate}
                className="w-full bg-green-500 text-white py-3 rounded-lg hover:bg-green-600 transition-colors"
              >
                计算结束日期
              </button>
            </>
          )}
        </div>

        {/* 结果显示 */}
        {result && (
          <div className="bg-gray-700 rounded-lg p-6 mt-6">
            <h3 className="text-lg font-semibold text-white mb-4">计算结果</h3>
            {result.type === 'period' ? (
              <div className="space-y-4">
                {/* 工作天数 */}
                <div className="text-center text-2xl font-bold text-green-400">
                  {result.workDays}个工作日
                </div>

                {/* 统计信息 */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <p className="text-gray-400">日期区间：</p>
                    <p className="text-white font-semibold">{result.startDate} ~ {result.endDate}</p>
                  </div>
                  <div>
                    <p className="text-gray-400">合计天数：</p>
                    <p className="text-white font-semibold">{result.totalDays}</p>
                  </div>
                  <div>
                    <p className="text-gray-400">周末天数：</p>
                    <p className="text-white font-semibold">{result.weekendDays}</p>
                  </div>
                  <div>
                    <p className="text-gray-400">法定假日：</p>
                    <p className="text-white font-semibold">{result.holidayDays}</p>
                  </div>
                  <div>
                    <p className="text-gray-400">调休上班：</p>
                    <p className="text-white font-semibold">{result.workAdjustDays}</p>
                  </div>
                  <div>
                    <p className="text-gray-400">带薪假期：</p>
                    <p className="text-white font-semibold">{result.paidHolidays}</p>
                  </div>
                  <div>
                    <p className="text-gray-400">计薪天数：</p>
                    <p className="text-white font-semibold">{result.payDays}</p>
                  </div>
                </div>

                {/* 周末放假列表 */}
                {result.weekendList.length > 0 && (
                  <div>
                    <h4 className="text-lg font-semibold text-white mb-2">周末放假:(已排除重叠的节日)</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2">
                      {result.weekendList.map((item, index) => (
                        <div key={index} className="text-white">
                          <span className="text-green-400 font-semibold">{item.date}：</span>{item.day}
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* 节日放假列表 */}
                {result.holidayList.length > 0 && (
                  <div>
                    <h4 className="text-lg font-semibold text-white mb-2">节日放假:</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2">
                      {result.holidayList.map((item, index) => (
                        <div key={index} className="text-white">
                          <span className="text-green-400 font-semibold">{item.date}：</span>{item.name}({item.day}){item.paid ? '(带薪)' : ''}
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* 调休上班列表 */}
                {result.workAdjustList.length > 0 && (
                  <div>
                    <h4 className="text-lg font-semibold text-white mb-2">调休上班:</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2">
                      {result.workAdjustList.map((item, index) => (
                        <div key={index} className="text-white">
                          <span className="text-green-400 font-semibold">{item.date}：</span>{item.name}({item.day})
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <p className="text-white">
                从 <span className="font-semibold text-green-400">{result.startDate}</span> 开始，经过 <span className="font-semibold text-green-400">{result.workDays}</span> 个工作日后，结束日期为 <span className="font-semibold text-green-400">{result.endDate}</span>
              </p>
            )}
          </div>
        )}

        {/* 说明信息 */}
        <div className="bg-blue-900 bg-opacity-20 border border-blue-500 rounded-lg p-4 mt-6">
          <h3 className="text-lg font-semibold text-blue-400 mb-2">工作日计算器说明</h3>
          <p className="text-gray-300 text-sm">
            本工具可以自动计算某日期段的工作天数，自动减去周末、法定假日，并加上假期周末调休上班日。此处的周末已排除法定假日，不重复计算。支持2018-2026年。
          </p>
          <p className="text-gray-400 text-xs mt-2">
            提示：本工具仅适合严格按照国务院发布的《节假日安排》放假调休的企业使用。
          </p>
        </div>
      </div>
    </div>
  )
}

export default WorkingDayCalculator