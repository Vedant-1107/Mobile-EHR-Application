import React from 'react'
import AlertsList from '../components/AlertsList'
import { childrenData } from '../data/dummyData'

export default function Alerts() {
  return (
    <div className="space-y-4">
      <h2 className="text-xl font-semibold">Alerts</h2>
      <p className="text-gray-600 text-sm">List of children with overdue or missed vaccinations.</p>
      <AlertsList data={childrenData} />
    </div>
  )
}