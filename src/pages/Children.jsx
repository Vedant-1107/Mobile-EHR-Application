import React from 'react'
import DataTable from '../components/DataTable'
import { childrenData } from '../data/dummyData'

export default function Children() {
  return (
    <div className="space-y-4">
      <h2 className="text-xl font-semibold">Children Records</h2>
      <p className="text-gray-600 text-sm">List of registered children and their vaccination details.</p>
      <DataTable data={childrenData} />
    </div>
  )
}