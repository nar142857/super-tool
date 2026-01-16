import { useState, useEffect, useRef } from 'react'

function Stopwatch() {
  // 状态管理
  const [isRunning, setIsRunning] = useState(false)
  const [time, setTime] = useState(0) // 毫秒
  const [laps, setLaps] = useState([])
  const intervalRef = useRef(null)
  const lastLapTimeRef = useRef(0)

  // 格式化时间显示
  const formatTime = (ms) => {
    const totalSeconds = ms / 1000
    const hours = Math.floor(totalSeconds / 3600)
    const minutes = Math.floor((totalSeconds % 3600) / 60)
    const seconds = Math.floor(totalSeconds % 60)
    const milliseconds = Math.floor((ms % 1000) / 10)
    
    return {
      hours: hours.toString().padStart(2, '0'),
      minutes: minutes.toString().padStart(2, '0'),
      seconds: seconds.toString().padStart(2, '0'),
      milliseconds: milliseconds.toString().padStart(2, '0')
    }
  }

  // 开始计时
  const startTimer = () => {
    if (!isRunning) {
      setIsRunning(true)
      const startTime = Date.now() - time
      intervalRef.current = setInterval(() => {
        setTime(Date.now() - startTime)
      }, 10)
    }
  }

  // 停止计时
  const stopTimer = () => {
    if (isRunning) {
      setIsRunning(false)
      if (intervalRef.current) {
        clearInterval(intervalRef.current)
        intervalRef.current = null
      }
    }
  }

  // 开始/停止切换
  const toggleTimer = () => {
    if (isRunning) {
      stopTimer()
    } else {
      startTimer()
    }
  }

  // 记录计次
  const recordLap = () => {
    if (isRunning) {
      const currentTime = time
      const lapTime = currentTime - lastLapTimeRef.current
      lastLapTimeRef.current = currentTime
      setLaps([...laps, {
        lap: laps.length + 1,
        time: currentTime,
        lapTime: lapTime
      }])
    }
  }

  // 复位计时器
  const resetTimer = () => {
    stopTimer()
    setTime(0)
    setLaps([])
    lastLapTimeRef.current = 0
  }

  // 键盘快捷键处理
  useEffect(() => {
    const handleKeyPress = (e) => {
      if (e.key.toLowerCase() === 'a') {
        toggleTimer()
      } else if (e.key.toLowerCase() === 's') {
        recordLap()
      } else if (e.key.toLowerCase() === 'c') {
        resetTimer()
      }
    }

    window.addEventListener('keydown', handleKeyPress)
    return () => {
      window.removeEventListener('keydown', handleKeyPress)
    }
  }, [isRunning, time, laps])

  // 组件卸载时清理
  useEffect(() => {
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current)
      }
    }
  }, [])

  const formattedTime = formatTime(time)

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-white">在线秒表计时器</h2>
      
      <div className="bg-gray-800 rounded-lg p-6 space-y-6">
        {/* 提示信息 */}
        <div className="bg-blue-900 bg-opacity-20 border border-blue-500 rounded-lg p-4">
          <p className="text-blue-400">提示：键盘快捷键：A-开始/停止，S-计次，C-复位</p>
        </div>

        {/* 时间显示 */}
        <div className="text-center">
          <div className="text-6xl font-mono text-white mb-4">
            {formattedTime.hours}:{formattedTime.minutes}:{formattedTime.seconds}.{formattedTime.milliseconds}
          </div>
        </div>

        {/* 控制按钮 */}
        <div className="flex justify-center space-x-4">
          <button
            onClick={toggleTimer}
            className={`px-8 py-3 rounded-lg text-lg font-semibold transition-colors ${isRunning ? 'bg-red-500 hover:bg-red-600 text-white' : 'bg-green-500 hover:bg-green-600 text-white'}`}
          >
            {isRunning ? '停止' : '开始'}
          </button>
          <button
            onClick={recordLap}
            disabled={!isRunning}
            className={`px-8 py-3 rounded-lg text-lg font-semibold transition-colors ${isRunning ? 'bg-gray-700 hover:bg-gray-600 text-white' : 'bg-gray-600 text-gray-400 cursor-not-allowed'}`}
          >
            计次
          </button>
          <button
            onClick={resetTimer}
            className="px-8 py-3 bg-gray-700 text-white rounded-lg text-lg font-semibold hover:bg-gray-600 transition-colors"
          >
            复位
          </button>
        </div>

        {/* 计次列表 */}
        {laps.length > 0 && (
          <div className="mt-8">
            <h3 className="text-xl font-semibold text-white mb-4">计次记录</h3>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse">
                <thead>
                  <tr className="border-b border-gray-700">
                    <th className="text-left py-3 px-4 text-gray-400">计次</th>
                    <th className="text-left py-3 px-4 text-gray-400">总时间</th>
                    <th className="text-right py-3 px-4 text-gray-400">计次时间</th>
                  </tr>
                </thead>
                <tbody>
                  {laps.map((lap, index) => {
                    const totalFormatted = formatTime(lap.time)
                    const lapFormatted = formatTime(lap.lapTime)
                    return (
                      <tr key={index} className="border-b border-gray-700 hover:bg-gray-700 transition-colors">
                        <td className="py-3 px-4 text-white">{lap.lap}</td>
                        <td className="py-3 px-4 font-mono text-white">
                          {totalFormatted.hours}:{totalFormatted.minutes}:{totalFormatted.seconds}.{totalFormatted.milliseconds}
                        </td>
                        <td className="py-3 px-4 font-mono text-right text-white">
                          {lapFormatted.hours}:{lapFormatted.minutes}:{lapFormatted.seconds}.{lapFormatted.milliseconds}
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* 使用说明 */}
        <div className="bg-gray-700 bg-opacity-50 rounded-lg p-4 mt-8">
          <h3 className="text-lg font-semibold text-white mb-2">使用说明</h3>
          <ul className="list-disc list-inside text-gray-300 space-y-1">
            <li>点击“开始”按钮或键盘“A”可以启动秒表。</li>
            <li>秒表计时中点击“停止”按钮或键盘“A”可以停止秒表。</li>
            <li>秒表计时中点击“计次”按钮或键盘“S”可以计次。</li>
            <li>点击“复位”按钮或键盘“C”可清除所有记录。</li>
          </ul>
        </div>
      </div>
    </div>
  )
}

export default Stopwatch