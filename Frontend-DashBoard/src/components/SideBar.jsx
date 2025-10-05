import React from 'react'
import { NavLink } from 'react-router-dom'
import { Home, Users, BarChart2, AlertTriangle, Activity, Settings } from 'lucide-react'

export default function Sidebar({ collapsed }) {
  const links = [
    { path: '/', label: 'Overview', icon: Home },
    { path: '/children', label: 'Children', icon: Users },
    { path: '/coverage', label: 'Coverage', icon: BarChart2 },
    { path: '/alerts', label: 'Alerts', icon: AlertTriangle },
    { path: '/reports', label: 'Reports', icon: Activity },
    { path: '/settings', label: 'Settings', icon: Settings },
  ]

  return (
    <div className={`bg-white border-r h-full ${collapsed ? 'w-16' : 'w-64'} transition-all`}>
      <div className="p-4">
        {!collapsed && <div className="text-sm font-semibold mb-4">Navigation</div>}
        <nav className="flex flex-col gap-1">
          {links.map(({ path, label, icon: Icon }) => (
            <NavLink
              key={path}
              to={path}
              className={({ isActive }) =>
                `flex items-center gap-3 w-full text-left p-2 rounded-md hover:bg-gray-100 ${
                  isActive ? 'bg-indigo-50 border border-indigo-100' : ''
                }`
              }
            >
              <div className="p-2 rounded-md bg-gray-100 group-hover:bg-indigo-50">
                <Icon size={16} />
              </div>
              {!collapsed && <div className="text-sm text-gray-700">{label}</div>}
            </NavLink>
          ))}
        </nav>
      </div>
    </div>
  )
}