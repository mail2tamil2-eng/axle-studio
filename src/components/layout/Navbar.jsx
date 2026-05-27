import { Search, Bell, ChevronDown, User, LogOut } from 'lucide-react'
import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'motion/react'

export function Navbar({ isCollapsed }) {
  const [isProfileOpen, setIsProfileOpen] = useState(false)
  const profileRef = useRef(null)

  useEffect(() => {
    function handleClickOutside(event) {
      if (profileRef.current && !profileRef.current.contains(event.target)) {
        setIsProfileOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  return (
    <header
      className="fixed top-0 right-0 h-14 bg-white border-b border-gray-100 flex items-center justify-between px-6 z-20 shadow-sm transition-all duration-300"
      style={{ left: isCollapsed ? '80px' : '256px' }}
    >
      {/* Search */}
      <div className="flex-1 max-w-xl">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" aria-hidden="true" />
          <input
            type="text"
            placeholder="Search here..."
            aria-label="Global search"
            className="w-full pl-10 pr-4 py-2 bg-gray-50 border border-gray-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 transition-all text-sm"
          />
        </div>
      </div>

      {/* Right section */}
      <div className="flex items-center gap-4">
        {/* Notifications */}
        <button
          aria-label="Notifications"
          className="relative p-2 hover:bg-gray-50 rounded-lg transition-colors"
        >
          <Bell className="w-5 h-5 text-gray-600" aria-hidden="true" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-orange-500 rounded-full" aria-hidden="true" />
        </button>

        {/* User profile */}
        <div className="relative" ref={profileRef}>
          <button
            onClick={() => setIsProfileOpen(!isProfileOpen)}
            className="flex items-center gap-2.5 hover:bg-gray-50 rounded-lg px-2 py-1 transition-colors"
            aria-label="User menu"
            aria-expanded={isProfileOpen}
          >
            <div className="w-8 h-8 bg-gradient-to-br from-orange-400 to-orange-600 rounded-full flex items-center justify-center text-white text-sm font-semibold shrink-0">
              A
            </div>
            <div className="text-left hidden sm:block">
              <p className="text-sm font-semibold text-gray-700 leading-none">Admin User</p>
              <p className="text-xs text-gray-400 mt-0.5">Site Admin</p>
            </div>
            <ChevronDown className="w-4 h-4 text-gray-500" aria-hidden="true" />
          </button>

          <AnimatePresence>
            {isProfileOpen && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.15 }}
                className="absolute right-0 top-12 bg-white border border-gray-100 rounded-lg shadow-md w-44 z-50"
              >
                <div className="p-2">
                  <button className="flex items-center gap-3 w-full text-left px-3 py-2 hover:bg-gray-50 rounded-lg transition-colors">
                    <User className="w-4 h-4 text-gray-500" aria-hidden="true" />
                    <span className="text-sm text-gray-700">Profile</span>
                  </button>
                  <button className="flex items-center gap-3 w-full text-left px-3 py-2 hover:bg-gray-50 rounded-lg transition-colors">
                    <LogOut className="w-4 h-4 text-gray-500" aria-hidden="true" />
                    <span className="text-sm text-gray-700">Logout</span>
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </header>
  )
}
