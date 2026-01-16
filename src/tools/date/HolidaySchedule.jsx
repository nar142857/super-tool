import { useState, useEffect } from 'react'

function HolidaySchedule() {
  const [currentDate, setCurrentDate] = useState('')
  const [closestHoliday, setClosestHoliday] = useState({})
  const [holidays, setHolidays] = useState([])

  // 2026年放假安排数据
  const holidayData = [
    { date: '2026-01-01', name: '元旦', type: '放假 带薪', daysUntil: -15 },
    { date: '2026-01-02', name: '元旦', type: '放假', daysUntil: -14 },
    { date: '2026-01-03', name: '元旦', type: '放假', daysUntil: -13 },
    { date: '2026-01-04', name: '元旦后补班(周日)', type: '上班', daysUntil: -12 },
    { date: '2026-02-14', name: '春节前补班(周六)', type: '上班', daysUntil: 29 },
    { date: '2026-02-15', name: '农历廿八', type: '放假', daysUntil: 30 },
    { date: '2026-02-16', name: '农历除夕', type: '放假 带薪', daysUntil: 31 },
    { date: '2026-02-17', name: '春节初一', type: '放假 带薪', daysUntil: 32 },
    { date: '2026-02-18', name: '春节初二', type: '放假 带薪', daysUntil: 33 },
    { date: '2026-02-19', name: '春节初三', type: '放假 带薪', daysUntil: 34 },
    { date: '2026-02-20', name: '春节初四', type: '放假', daysUntil: 35 },
    { date: '2026-02-21', name: '春节初五', type: '放假', daysUntil: 36 },
    { date: '2026-02-22', name: '春节初六', type: '放假', daysUntil: 37 },
    { date: '2026-02-23', name: '春节初七', type: '放假', daysUntil: 38 },
    { date: '2026-02-28', name: '春节后补班(周六)', type: '上班', daysUntil: 43 },
    { date: '2026-04-04', name: '清明节', type: '放假 带薪', daysUntil: 78 },
    { date: '2026-04-05', name: '清明节', type: '放假', daysUntil: 79 },
    { date: '2026-04-06', name: '清明节', type: '放假', daysUntil: 80 },
    { date: '2026-05-01', name: '劳动节', type: '放假 带薪', daysUntil: 105 },
    { date: '2026-05-02', name: '劳动节', type: '放假 带薪', daysUntil: 106 },
    { date: '2026-05-03', name: '劳动节', type: '放假', daysUntil: 107 },
    { date: '2026-05-04', name: '劳动节', type: '放假', daysUntil: 108 },
    { date: '2026-05-05', name: '劳动节', type: '放假', daysUntil: 109 },
    { date: '2026-05-09', name: '劳动节后补班(周六)', type: '上班', daysUntil: 113 },
    { date: '2026-06-19', name: '端午节', type: '放假 带薪', daysUntil: 154 },
    { date: '2026-06-20', name: '端午节', type: '放假', daysUntil: 155 },
    { date: '2026-06-21', name: '端午节', type: '放假', daysUntil: 156 },
    { date: '2026-09-20', name: '中秋节前补班(周日)', type: '上班', daysUntil: 247 },
    { date: '2026-09-25', name: '中秋节', type: '放假 带薪', daysUntil: 252 },
    { date: '2026-09-26', name: '中秋节', type: '放假', daysUntil: 253 },
    { date: '2026-09-27', name: '中秋节', type: '放假', daysUntil: 254 },
    { date: '2026-10-01', name: '国庆节', type: '放假 带薪', daysUntil: 258 },
    { date: '2026-10-02', name: '国庆节', type: '放假 带薪', daysUntil: 259 },
    { date: '2026-10-03', name: '国庆节', type: '放假 带薪', daysUntil: 260 },
    { date: '2026-10-04', name: '国庆节', type: '放假', daysUntil: 261 },
    { date: '2026-10-05', name: '国庆节', type: '放假', daysUntil: 262 },
    { date: '2026-10-06', name: '国庆节', type: '放假', daysUntil: 263 },
    { date: '2026-10-07', name: '国庆节', type: '放假', daysUntil: 264 },
    { date: '2026-10-10', name: '国庆节后补班(周六)', type: '上班', daysUntil: 267 }
  ]

  // 初始化当前日期和最近节日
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

    // 设置放假数据
    setHolidays(holidayData)

    // 计算最近的节日 - 只考虑放假类型
    const upcomingHolidays = holidayData.filter(holiday => holiday.daysUntil > 0 && holiday.type.includes('放假'))
    if (upcomingHolidays.length > 0) {
      const closest = upcomingHolidays.reduce((prev, current) => {
        return (prev.daysUntil < current.daysUntil) ? prev : current
      })
      setClosestHoliday(closest)
    }
  }, [])

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-white">2026年放假安排查询</h2>
      
      <div className="space-y-4">
        {/* 当前日期和最近节日 */}
        <div className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg p-6 text-white">
          <p className="text-lg">{currentDate}</p>
          {closestHoliday.date && (
            <p className="text-lg mt-2">
              最近的节日是{closestHoliday.date}的{closestHoliday.name}，还有{closestHoliday.daysUntil}天
            </p>
          )}
        </div>

        {/* 放假安排表格 */}
        <div className="bg-gray-800 rounded-lg p-4">
          <h3 className="text-lg font-semibold text-white mb-4">2026年全年公休放假安排</h3>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="border-b border-gray-700">
                  <th className="text-left py-2 px-4 text-gray-400">日期</th>
                  <th className="text-left py-2 px-4 text-gray-400">名称</th>
                  <th className="text-left py-2 px-4 text-gray-400">类型</th>
                  <th className="text-right py-2 px-4 text-gray-400">距离天数</th>
                </tr>
              </thead>
              <tbody>
                {holidays.map((holiday, index) => (
                  <tr key={index} className="border-b border-gray-700 hover:bg-gray-700 transition-colors">
                    <td className="py-2 px-4">{holiday.date}</td>
                    <td className="py-2 px-4">{holiday.name}</td>
                    <td className="py-2 px-4">
                      <span className={`inline-block px-2 py-1 rounded text-xs ${holiday.type.includes('放假') ? 'bg-green-500 text-white' : 'bg-red-500 text-white'}`}>
                        {holiday.type}
                      </span>
                    </td>
                    <td className="text-right py-2 px-4">
                      {holiday.daysUntil > 0 ? `还有${holiday.daysUntil}天` : holiday.daysUntil === 0 ? '今天' : `已过去${Math.abs(holiday.daysUntil)}天`}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

      </div>
    </div>
  )
}

export default HolidaySchedule