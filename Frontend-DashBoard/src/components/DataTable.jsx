import React, { useState, useMemo } from 'react'

export default function DataTable({ data }) {
  const [query, setQuery] = useState('')
  const [village, setVillage] = useState('All')
  const [status, setStatus] = useState('All')

  const villages = useMemo(() => ['All', ...Array.from(new Set(data.map((d) => d.village)))], [data])
  const statuses = useMemo(() => ['All', ...Array.from(new Set(data.map((d) => d.status)))], [data])

  const filtered = data.filter((d) => {
    const q = query.trim().toLowerCase()
    if (q && !d.name.toLowerCase().includes(q) && !d.village.toLowerCase().includes(q)) return false
    if (village !== 'All' && d.village !== village) return false
    if (status !== 'All' && d.status !== status) return false
    return true
  })

  return (
    <div className="p-4 bg-white rounded-2xl shadow-sm border">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 mb-4">
        <div className="flex items-center gap-2 w-full md:w-1/2">
          <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search by name or village" className="w-full p-2 border rounded-lg text-sm" />
        </div>
        <div className="flex items-center gap-2">
          <select value={village} onChange={(e) => setVillage(e.target.value)} className="p-2 border rounded-lg text-sm">
            {villages.map((v) => <option key={v} value={v}>{v}</option>)}
          </select>
          <select value={status} onChange={(e) => setStatus(e.target.value)} className="p-2 border rounded-lg text-sm">
            {statuses.map((s) => <option key={s} value={s}>{s}</option>)}
          </select>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full table-auto text-left">
          <thead className="text-xs text-gray-500 border-b">
            <tr>
              <th className="py-2 px-3">Name</th>
              <th className="py-2 px-3">Age</th>
              <th className="py-2 px-3">Gender</th>
              <th className="py-2 px-3">Village</th>
              <th className="py-2 px-3">Status</th>
              <th className="py-2 px-3">Next Due</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((c) => (
              <tr key={c.id} className="hover:bg-gray-50">
                <td className="py-2 px-3">{c.name}</td>
                <td className="py-2 px-3">{c.age}</td>
                <td className="py-2 px-3">{c.gender}</td>
                <td className="py-2 px-3">{c.village}</td>
                <td className="py-2 px-3">
                  <span className={`px-2 py-1 rounded-full text-xs ${c.status === 'Overdue' || c.status === 'Not' ? 'bg-red-100 text-red-700' : c.status === 'Fully' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}>
                    {c.status}
                  </span>
                </td>
                <td className="py-2 px-3">{c.nextDue}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}