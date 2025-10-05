import React from 'react'
import CoveragePie from '../components/CoveragePie'
import TrendsLine from '../components/TrendsLine'
import { pieData, PIE_COLORS, lineData } from '../data/dummyData'

export default function Coverage() {
  return (
    <div className="space-y-6">
      <h2 className="text-xl font-semibold">Vaccination Coverage</h2>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <CoveragePie data={pieData} colors={PIE_COLORS} />
        <div className="lg:col-span-2">
          <TrendsLine data={lineData} />
        </div>
      </div>
    </div>
  )
}