import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'motion/react'
import { toast } from 'sonner'
import {
  Plus, Search, Filter, Calendar, Users, BarChart3,
  Eye, Edit, Copy, Trash2, Send, ClipboardList, Clock, AlertCircle,
} from 'lucide-react'

const initialSurveys = [
  {
    id: 1,
    title: 'Training Need Analysis - Q2 2026',
    description: 'Quarterly training needs assessment for all departments',
    status: 'active',
    targetAudience: 'All Learners',
    totalQuestions: 8,
    totalResponses: 145,
    targetResponses: 250,
    startDate: '2026-05-01',
    endDate: '2026-05-31',
    createdBy: 'Admin User',
    createdDate: '2026-04-28',
    isTemplate: false,
    reminderDays: 3,
  },
  {
    id: 2,
    title: 'Technical Skills Assessment',
    description: 'Assess technical skill gaps in development team',
    status: 'scheduled',
    targetAudience: 'Development Cohort',
    totalQuestions: 12,
    totalResponses: 0,
    targetResponses: 45,
    startDate: '2026-05-25',
    endDate: '2026-06-10',
    createdBy: 'Admin User',
    createdDate: '2026-05-18',
    isTemplate: false,
    reminderDays: 5,
  },
  {
    id: 3,
    title: 'Default Training Need Analysis Template',
    description: 'Standard template for training need analysis with 8 predefined questions',
    status: 'draft',
    targetAudience: 'Not Set',
    totalQuestions: 8,
    totalResponses: 0,
    targetResponses: 0,
    startDate: '',
    endDate: '',
    createdBy: 'System',
    createdDate: '2026-01-01',
    isTemplate: true,
  },
  {
    id: 4,
    title: 'Post-Training Feedback',
    description: 'Gather feedback after training completion',
    status: 'closed',
    targetAudience: 'React Training Cohort',
    totalQuestions: 10,
    totalResponses: 42,
    targetResponses: 42,
    startDate: '2026-04-15',
    endDate: '2026-04-30',
    createdBy: 'Admin User',
    createdDate: '2026-04-10',
    isTemplate: false,
  },
]

function StatusBadge({ status }) {
  const map = {
    draft:     { label: 'Draft',     cls: 'bg-gray-100 text-gray-800 border-gray-300',    icon: Edit },
    scheduled: { label: 'Scheduled', cls: 'bg-blue-100 text-blue-800 border-blue-300',    icon: Clock },
    active:    { label: 'Active',    cls: 'bg-green-100 text-green-800 border-green-300', icon: Send },
    closed:    { label: 'Closed',    cls: 'bg-red-100 text-red-800 border-red-300',       icon: null },
  }
  const { label, cls, icon: Icon } = map[status] || map.draft
  return (
    <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium border ${cls}`}>
      {Icon && <Icon className="w-3 h-3" aria-hidden="true" />}
      {label}
    </span>
  )
}

export function SurveyManagement() {
  const navigate = useNavigate()
  const [currentView, setCurrentView] = useState('list')
  const [statusFilter, setStatusFilter] = useState('all')
  const [searchQuery, setSearchQuery] = useState('')
  const [surveys, setSurveys] = useState(initialSurveys)

  const filtered = surveys.filter((s) => {
    const matchStatus  = statusFilter === 'all' || s.status === statusFilter
    const matchSearch  = s.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         s.description.toLowerCase().includes(searchQuery.toLowerCase())
    const matchView    = currentView === 'templates' ? s.isTemplate : !s.isTemplate
    return matchStatus && matchSearch && matchView
  })

  const stats = {
    total:          surveys.filter((s) => !s.isTemplate).length,
    active:         surveys.filter((s) => s.status === 'active').length,
    scheduled:      surveys.filter((s) => s.status === 'scheduled').length,
    totalResponses: surveys.reduce((sum, s) => sum + s.totalResponses, 0),
    templates:      surveys.filter((s) => s.isTemplate).length,
  }

  const handleDelete = (id, title) => {
    if (window.confirm(`Delete "${title}"?`)) {
      setSurveys((prev) => prev.filter((s) => s.id !== id))
      toast.success('Survey deleted successfully')
    }
  }

  const handleDuplicate = (survey) => {
    const copy = {
      ...survey,
      id: Math.max(...surveys.map((s) => s.id)) + 1,
      title: `${survey.title} (Copy)`,
      status: 'draft',
      totalResponses: 0,
      createdDate: new Date().toISOString().split('T')[0],
      isTemplate: false,
    }
    setSurveys((prev) => [copy, ...prev])
    toast.success('Survey duplicated successfully')
  }

  const handleUseTemplate = (template) => {
    navigate(`/admin/surveys/create?template=${template.id}`)
  }

  return (
    <div className="space-y-6">
      {/* Page header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Survey Management</h1>
          <p className="text-sm text-gray-500 mt-0.5">Create and manage training need analysis surveys</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1 bg-gray-100 rounded-lg p-0.5">
            {[
              { key: 'list',      label: 'Surveys' },
              { key: 'templates', label: `Templates (${stats.templates})` },
            ].map(({ key, label }) => (
              <button
                key={key}
                onClick={() => setCurrentView(key)}
                className={`px-4 py-1.5 rounded-md text-sm font-medium transition-colors ${
                  currentView === key
                    ? 'bg-white text-gray-900 shadow-sm'
                    : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
          <button
            onClick={() => navigate('/admin/surveys/create')}
            className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-lg hover:shadow-lg transition-all font-medium text-sm"
          >
            <Plus className="w-4 h-4" aria-hidden="true" />
            Create Survey
          </button>
        </div>
      </div>

      {/* Survey list view */}
      {currentView === 'list' && (
        <>
          {/* Stat cards */}
          <div className="grid grid-cols-4 gap-4">
            {[
              { label: 'Total Surveys',   value: stats.total,          color: 'text-gray-900',   bg: 'bg-blue-100',   icon: ClipboardList, iconColor: 'text-blue-600' },
              { label: 'Active',          value: stats.active,         color: 'text-green-600',  bg: 'bg-green-100',  icon: Send,          iconColor: 'text-green-600' },
              { label: 'Scheduled',       value: stats.scheduled,      color: 'text-blue-600',   bg: 'bg-blue-100',   icon: Clock,         iconColor: 'text-blue-600' },
              { label: 'Total Responses', value: stats.totalResponses, color: 'text-purple-600', bg: 'bg-purple-100', icon: Users,         iconColor: 'text-purple-600' },
            ].map(({ label, value, color, bg, icon: Icon, iconColor }, i) => (
              <motion.div
                key={label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                className="bg-white rounded-xl border-2 border-gray-200 p-6"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600 font-medium">{label}</p>
                    <p className={`text-3xl font-bold mt-2 ${color}`}>{value}</p>
                  </div>
                  <div className={`w-12 h-12 rounded-lg ${bg} flex items-center justify-center`}>
                    <Icon className={`w-6 h-6 ${iconColor}`} aria-hidden="true" />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Filters */}
          <div className="bg-white rounded-xl border-2 border-gray-200 p-6">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  <span className="flex items-center gap-2"><Search className="w-4 h-4" aria-hidden="true" /> Search</span>
                </label>
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search surveys..."
                  aria-label="Search surveys"
                  className="w-full px-4 py-2.5 border-2 border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                />
              </div>
              <div>
                <label htmlFor="status-filter" className="block text-sm font-semibold text-gray-700 mb-2">
                  <span className="flex items-center gap-2"><Filter className="w-4 h-4" aria-hidden="true" /> Status</span>
                </label>
                <select
                  id="status-filter"
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="w-full px-4 py-2.5 border-2 border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 bg-white"
                >
                  <option value="all">All Statuses</option>
                  <option value="draft">Draft</option>
                  <option value="scheduled">Scheduled</option>
                  <option value="active">Active</option>
                  <option value="closed">Closed</option>
                </select>
              </div>
            </div>
          </div>

          {/* Survey list */}
          <div className="bg-white rounded-xl border-2 border-gray-200 shadow-sm">
            {filtered.length === 0 ? (
              <div className="p-12 text-center">
                <ClipboardList className="w-16 h-16 text-gray-300 mx-auto mb-4" aria-hidden="true" />
                <p className="text-gray-500 font-medium">No surveys found</p>
                <p className="text-sm text-gray-400 mt-1">Create your first survey to get started</p>
              </div>
            ) : (
              <div className="divide-y divide-gray-200">
                {filtered.map((survey, index) => (
                  <motion.div
                    key={survey.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className="p-6 hover:bg-gray-50 transition-colors"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-3 mb-2 flex-wrap">
                          <h3 className="text-base font-bold text-gray-900">{survey.title}</h3>
                          <StatusBadge status={survey.status} />
                        </div>
                        <p className="text-sm text-gray-600 mb-3">{survey.description}</p>

                        <div className="flex items-center gap-5 flex-wrap text-sm text-gray-500">
                          <span className="flex items-center gap-1">
                            <Users className="w-4 h-4" aria-hidden="true" />
                            {survey.targetAudience}
                            {survey.targetResponses > 0 && (
                              <span className="text-gray-400">({survey.targetResponses > 200 ? '200+' : survey.targetResponses})</span>
                            )}
                          </span>
                          <span className="flex items-center gap-1">
                            <ClipboardList className="w-4 h-4" aria-hidden="true" />
                            {survey.totalQuestions} questions
                          </span>
                          <span className="flex items-center gap-1">
                            <BarChart3 className="w-4 h-4" aria-hidden="true" />
                            {survey.totalResponses}/{survey.targetResponses || 0} responses
                          </span>
                          {survey.startDate && survey.endDate && (
                            <span className="flex items-center gap-1">
                              <Calendar className="w-4 h-4" aria-hidden="true" />
                              {survey.startDate} – {survey.endDate}
                            </span>
                          )}
                          {survey.reminderDays && (
                            <span className="flex items-center gap-1">
                              <AlertCircle className="w-4 h-4" aria-hidden="true" />
                              Reminder: {survey.reminderDays} days
                            </span>
                          )}
                        </div>

                        {survey.status === 'active' && survey.targetResponses > 0 && (
                          <div className="mt-3">
                            <div className="flex items-center justify-between text-xs text-gray-600 mb-1">
                              <span>Response Rate</span>
                              <span>{Math.round((survey.totalResponses / survey.targetResponses) * 100)}%</span>
                            </div>
                            <div className="w-full bg-gray-200 rounded-full h-2">
                              <div
                                className="bg-gradient-to-r from-blue-500 to-indigo-500 h-2 rounded-full transition-all"
                                style={{ width: `${Math.min((survey.totalResponses / survey.targetResponses) * 100, 100)}%` }}
                                role="progressbar"
                                aria-valuenow={Math.round((survey.totalResponses / survey.targetResponses) * 100)}
                                aria-valuemin={0}
                                aria-valuemax={100}
                                aria-label={`Response rate ${Math.round((survey.totalResponses / survey.targetResponses) * 100)}%`}
                              />
                            </div>
                          </div>
                        )}
                      </div>

                      {/* Actions */}
                      <div className="flex items-center gap-1 shrink-0">
                        {[
                          { icon: Eye,   label: 'View',      cls: 'text-gray-600 hover:bg-gray-100',  onClick: () => navigate(`/admin/surveys/${survey.id}`) },
                          { icon: Edit,  label: 'Edit',      cls: 'text-blue-600 hover:bg-blue-100',  onClick: () => {} },
                          { icon: Copy,  label: 'Duplicate', cls: 'text-green-600 hover:bg-green-100', onClick: () => handleDuplicate(survey) },
                          { icon: Trash2, label: 'Delete',   cls: 'text-red-600 hover:bg-red-100',    onClick: () => handleDelete(survey.id, survey.title) },
                        ].map(({ icon: Icon, label, cls, onClick }) => (
                          <button
                            key={label}
                            aria-label={`${label} survey`}
                            title={label}
                            onClick={onClick}
                            className={`p-2 rounded-lg transition-colors group relative ${cls}`}
                          >
                            <Icon className="w-4 h-4" aria-hidden="true" />
                            <span className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2 py-1 bg-gray-900 text-white text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
                              {label}
                            </span>
                          </button>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}
          </div>
        </>
      )}

      {/* Templates view */}
      {currentView === 'templates' && (
        <>
          <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl border-2 border-purple-200 p-6">
            <h2 className="text-base font-bold text-purple-900 mb-1">Survey Templates</h2>
            <p className="text-sm text-purple-700">Create new surveys from pre-built templates or save your own for future use.</p>
          </div>

          <div className="bg-white rounded-xl border-2 border-gray-200 shadow-sm">
            {filtered.length === 0 ? (
              <div className="p-12 text-center">
                <ClipboardList className="w-16 h-16 text-gray-300 mx-auto mb-4" aria-hidden="true" />
                <p className="text-gray-500 font-medium">No templates found</p>
                <p className="text-sm text-gray-400 mt-1">Save a survey as template to get started</p>
              </div>
            ) : (
              <div className="grid grid-cols-3 gap-6 p-6">
                {filtered.map((template, index) => (
                  <motion.div
                    key={template.id}
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: index * 0.05 }}
                    className="bg-white rounded-xl border-2 border-purple-200 p-6 hover:shadow-lg transition-all"
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div className="w-12 h-12 rounded-lg bg-purple-100 flex items-center justify-center">
                        <ClipboardList className="w-6 h-6 text-purple-600" aria-hidden="true" />
                      </div>
                      <span className="px-3 py-1 bg-purple-100 text-purple-800 text-xs font-medium rounded-full">Template</span>
                    </div>
                    <h3 className="text-base font-bold text-gray-900 mb-2">{template.title}</h3>
                    <p className="text-sm text-gray-600 mb-4 line-clamp-2">{template.description}</p>
                    <div className="flex items-center gap-2 text-sm text-gray-500 mb-4">
                      <ClipboardList className="w-4 h-4" aria-hidden="true" />
                      {template.totalQuestions} questions
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => handleUseTemplate(template)}
                        className="flex-1 px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg transition-colors font-medium text-sm"
                      >
                        Use Template
                      </button>
                      <button
                        aria-label="Edit template"
                        onClick={() => navigate(`/admin/surveys/edit/${template.id}`)}
                        className="p-2 text-purple-600 hover:bg-purple-100 rounded-lg transition-colors"
                      >
                        <Edit className="w-4 h-4" aria-hidden="true" />
                      </button>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}
          </div>
        </>
      )}
    </div>
  )
}
