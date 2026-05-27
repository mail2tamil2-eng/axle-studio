import { useState } from 'react'
import { Outlet } from 'react-router-dom'
import { Toaster } from 'sonner'
import { Navbar } from './Navbar'
import { Sidebar } from './Sidebar'

export function AppLayout() {
  const [isCollapsed, setIsCollapsed] = useState(false)

  return (
    <div className="min-h-screen bg-gray-50">
      <Toaster richColors position="top-right" />
      <Sidebar isCollapsed={isCollapsed} onToggle={() => setIsCollapsed((c) => !c)} />
      <Navbar isCollapsed={isCollapsed} />
      <main
        className="min-h-screen transition-all duration-300"
        style={{
          paddingLeft: isCollapsed ? '80px' : '256px',
          paddingTop: '56px',
        }}
      >
        <div className="p-6">
          <Outlet />
        </div>
      </main>
    </div>
  )
}
