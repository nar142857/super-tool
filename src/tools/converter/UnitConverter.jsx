import { useState } from 'react'

function UnitConverter() {
  const [fromValue, setFromValue] = useState('1')
  const [fromUnit, setFromUnit] = useState('meter')
  const [toUnit, setToUnit] = useState('kilometer')
  const [result, setResult] = useState('0.001')

  // 单位转换比率
  const conversionRates = {
    // 长度单位（以米为基准）
    meter: 1,
    kilometer: 0.001,
    centimeter: 100,
    millimeter: 1000,
    inch: 39.3701,
    foot: 3.28084,
    mile: 0.000621371
  }

  const convert = () => {
    const value = parseFloat(fromValue)
    if (isNaN(value)) {
      setResult('请输入有效数字')
      return
    }

    // 先转换为米，再转换为目标单位
    const valueInMeters = value / conversionRates[fromUnit]
    const convertedValue = valueInMeters * conversionRates[toUnit]
    
    setResult(convertedValue.toFixed(6))
  }

  // 当输入值或单位变化时自动转换
  useState(() => {
    convert()
  })

  const handleFromValueChange = (e) => {
    setFromValue(e.target.value)
    convert()
  }

  const handleFromUnitChange = (e) => {
    setFromUnit(e.target.value)
    convert()
  }

  const handleToUnitChange = (e) => {
    setToUnit(e.target.value)
    convert()
  }

  const swapUnits = () => {
    const tempUnit = fromUnit
    setFromUnit(toUnit)
    setToUnit(tempUnit)
    setFromValue(result)
    convert()
  }

  return (
    <div className="bg-white rounded-lg shadow p-6 max-w-md mx-auto">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">单位转换</h2>

      <div className="mb-6">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          从
        </label>
        <div className="flex space-x-2">
          <input
            type="number"
            value={fromValue}
            onChange={handleFromValueChange}
            className="flex-1 border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <select
            value={fromUnit}
            onChange={handleFromUnitChange}
            className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="meter">米 (m)</option>
            <option value="kilometer">千米 (km)</option>
            <option value="centimeter">厘米 (cm)</option>
            <option value="millimeter">毫米 (mm)</option>
            <option value="inch">英寸 (in)</option>
            <option value="foot">英尺 (ft)</option>
            <option value="mile">英里 (mi)</option>
          </select>
        </div>
      </div>

      <div className="flex justify-center mb-6">
        <button
          onClick={swapUnits}
          className="bg-gray-200 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-300 transition-colors"
        >
          ↔ 交换单位
        </button>
      </div>

      <div className="mb-6">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          到
        </label>
        <div className="flex space-x-2">
          <input
            type="text"
            value={result}
            readOnly
            className="flex-1 bg-gray-100 border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <select
            value={toUnit}
            onChange={handleToUnitChange}
            className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="meter">米 (m)</option>
            <option value="kilometer">千米 (km)</option>
            <option value="centimeter">厘米 (cm)</option>
            <option value="millimeter">毫米 (mm)</option>
            <option value="inch">英寸 (in)</option>
            <option value="foot">英尺 (ft)</option>
            <option value="mile">英里 (mi)</option>
          </select>
        </div>
      </div>

      <div className="p-4 bg-gray-50 rounded-lg">
        <p className="text-sm text-gray-600">
          提示：此工具支持长度单位的转换，更多单位类型将在后续版本中添加。
        </p>
      </div>
    </div>
  )
}

export default UnitConverter