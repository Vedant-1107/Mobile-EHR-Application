import React from 'react'
import SummaryCard from '../components/SummaryCard'
import CoveragePie from '../components/CoveragePie'
import TrendsLine from '../components/TrendsLine'
import DataTable from '../components/DataTable'
import AlertsList from '../components/AlertsList'
import { summaryData, pieData, PIE_COLORS, lineData, childrenData } from '../data/dummyData'

export default function Overview() {
  return (
    <div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {summaryData.map((s) => <SummaryCard key={s.id} item={s} />)}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-6">
        <CoveragePie data={pieData} colors={PIE_COLORS} />
        <div className="lg:col-span-2">
          <TrendsLine data={lineData} />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2">
          <DataTable data={childrenData} />
        </div>
        <div className="lg:col-span-1">
          <AlertsList data={childrenData} />
        </div>
      </div>
    </div>
  )
}