import React from 'react'
import { ResponsiveContainer, LineChart, Line, CartesianGrid, XAxis, YAxis, Tooltip, Legend } from 'recharts'

export default function TrendsLine({ data }) {
  return (
    <div className="p-4 bg-white rounded-2xl shadow-sm border h-80">
      <div className="font-semibold mb-2">Monthly Vaccination Trends</div>
      <ResponsiveContainer width="100%" height="85%">
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="month" />
          <YAxis />
          <Tooltip />
          <Legend />
          <Line type="monotone" dataKey="vaccinations" stroke="#60A5FA" strokeWidth={2} dot />
        </LineChart>
      </ResponsiveContainer>
    </div>
  )
}