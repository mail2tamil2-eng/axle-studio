import { motion, AnimatePresence } from 'motion/react'
import { FileQuestion, ChevronLeft } from 'lucide-react'
import { Link, useLocation } from 'react-router-dom'

const navItems = [
  { id: 'surveys', label: 'Survey Management', icon: FileQuestion, path: '/admin/surveys' },
]

export function Sidebar({ isCollapsed, onToggle }) {
  const location = useLocation()

  return (
    <motion.aside
      animate={{ width: isCollapsed ? 80 : 256 }}
      transition={{ duration: 0.3, ease: 'easeInOut' }}
      className="fixed left-0 top-0 h-screen bg-white border-r border-gray-100 flex flex-col shadow-sm z-30 overflow-hidden"
    >
      {/* Collapse toggle */}
      <button
        onClick={onToggle}
        aria-label={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
        className="absolute -right-3 top-24 w-6 h-6 bg-white border border-gray-200 rounded-full flex items-center justify-center hover:bg-gray-50 transition-colors shadow-md z-40"
      >
        <motion.div animate={{ rotate: isCollapsed ? 180 : 0 }} transition={{ duration: 0.3 }}>
          <ChevronLeft className="w-4 h-4 text-gray-600" aria-hidden="true" />
        </motion.div>
      </button>

      {/* Logo */}
      <div className="p-6 border-b border-gray-100 shrink-0">
        <AnimatePresence mode="wait">
          {!isCollapsed ? (
            <motion.div
              key="logo-full"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <span className="text-xl font-bold whitespace-nowrap">
                <span className="text-orange-500">Axle</span>
                <span className="text-gray-800"> Studio</span>
              </span>
            </motion.div>
          ) : (
            <motion.div
              key="logo-collapsed"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="flex justify-center"
            >
              <span className="text-xl font-bold text-orange-500">A</span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* ADMIN PANEL badge */}
      <AnimatePresence>
        {!isCollapsed && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="px-4 py-2 shrink-0"
          >
            <div className="bg-gradient-to-r from-red-500 to-orange-500 text-white text-xs font-bold px-3 py-1.5 rounded-lg text-center tracking-wide">
              ADMIN PANEL
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Nav */}
      <nav className="flex-1 p-4 overflow-hidden" aria-label="Main navigation">
        <div className="space-y-1">
          {navItems.map((item, index) => {
            const Icon = item.icon
            const isActive = location.pathname.startsWith(item.path)
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, delay: 0.1 + index * 0.05 }}
              >
                <Link
                  to={item.path}
                  title={isCollapsed ? item.label : undefined}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 relative group ${
                    isActive
                      ? 'bg-gradient-to-r from-orange-50 to-orange-100 text-orange-600 shadow-sm'
                      : 'text-gray-600 hover:bg-gray-50'
                  } ${isCollapsed ? 'justify-center' : ''}`}
                >
                  <motion.div
                    animate={{ rotate: isActive ? [0, -10, 10, 0] : 0 }}
                    transition={{ duration: 0.5 }}
                  >
                    <Icon className={`w-5 h-5 shrink-0 ${isActive ? 'text-orange-600' : 'text-gray-400'}`} aria-hidden="true" />
                  </motion.div>
                  <AnimatePresence>
                    {!isCollapsed && (
                      <motion.span
                        initial={{ opacity: 0, width: 0 }}
                        animate={{ opacity: 1, width: 'auto' }}
                        exit={{ opacity: 0, width: 0 }}
                        transition={{ duration: 0.2 }}
                        className="font-medium whitespace-nowrap overflow-hidden"
                      >
                        {item.label}
                      </motion.span>
                    )}
                  </AnimatePresence>

                  {/* Tooltip for collapsed state */}
                  {isCollapsed && (
                    <div className="absolute left-full ml-2 px-3 py-2 bg-gray-900 text-white text-sm rounded-lg opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-50">
                      {item.label}
                    </div>
                  )}
                </Link>
              </motion.div>
            )
          })}
        </div>
      </nav>

      {/* Footer */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.5 }}
        className="p-4 border-t border-gray-100 shrink-0"
      >
        <AnimatePresence mode="wait">
          {!isCollapsed ? (
            <motion.div
              key="footer-full"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="text-center text-xs text-gray-400"
            >
              Powered By <span className="font-semibold text-gray-500">NOVACTECH</span>
            </motion.div>
          ) : (
            <motion.div
              key="footer-collapsed"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="text-center text-xs"
            >
              <span className="font-semibold text-gray-500">NT</span>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </motion.aside>
  )
}
