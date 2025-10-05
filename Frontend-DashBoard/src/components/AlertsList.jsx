import React from 'react'

export default function AlertsList({ data }) {
  const overdue = data.filter((d) => d.status === 'Overdue' || d.status === 'Not')
  return (
    <div className="p-4 bg-white rounded-2xl shadow-sm border">
      <div className="flex items-center justify-between mb-3">
        <div className="font-semibold">Overdue Alerts</div>
        <div className="text-sm text-gray-500">{overdue.length} cases</div>
      </div>
      <div className="flex flex-col gap-2 max-h-64 overflow-y-auto">
        {overdue.map((o) => (
          <div key={o.id} className="p-3 rounded-lg border-l-4 border-red-200 bg-red-50 flex items-center justify-between">
            <div>
              <div className="font-medium">{o.name} <span className="text-xs text-gray-500">({o.village})</span></div>
              <div className="text-xs text-gray-600">Next due: {o.nextDue}</div>
            </div>
            <div className="text-sm text-red-600 font-semibold">{o.status}</div>
          </div>
        ))}
        {overdue.length === 0 && <div className="text-sm text-gray-500">No overdue cases</div>}
      </div>
    </div>
  )
}