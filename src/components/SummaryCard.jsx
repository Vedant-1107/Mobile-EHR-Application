import React from 'react'
import { motion } from 'framer-motion'

export default function SummaryCard({ item }) {
  return (
    <motion.div initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} className="p-4 bg-white rounded-2xl shadow-sm border">
      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="text-2xl font-semibold">{item.value}</div>
          <div className="text-xs text-gray-500">{item.desc}</div>
        </div>
        <div className="flex items-center justify-center w-12 h-12 rounded-lg bg-indigo-50 text-indigo-600 font-bold">{item.title.split(' ')[0].charAt(0)}</div>
      </div>
      <div className="mt-3 text-sm text-gray-600">{item.title}</div>
    </motion.div>
  )
}