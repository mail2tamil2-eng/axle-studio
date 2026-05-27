import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'motion/react'
import { ArrowLeft, Download, Users, TrendingUp, FileText, Calendar, ChevronDown } from 'lucide-react'
import { surveyDetail } from '../data/surveys'

function StatCard({ label, value, sub, icon: Icon, iconBg, iconColor, delay = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay }}
      className="bg-white rounded-xl border-2 border-gray-200 p-6 flex items-center justify-between"
    >
      <div>
        <p className="text-sm text-gray-500 font-medium">{label}</p>
        <p className="text-2xl font-bold text-gray-900 mt-1">{value}</p>
        {sub && <p className="text-xs text-gray-400 mt-0.5">{sub}</p>}
      </div>
      <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${iconBg}`}>
        <Icon className={`w-6 h-6 ${iconColor}`} aria-hidden="true" />
      </div>
    </motion.div>
  )
}

function BarQuestion({ question }) {
  return (
    <div className="bg-white rounded-xl border-2 border-gray-200 p-5">
      <h3 className="text-sm font-semibold text-gray-800 mb-4">
        {question.id}. {question.text}
      </h3>
      <div className="space-y-3">
        {question.options.map((opt) => (
          <div key={opt.label} className="flex items-center gap-3">
            <span className="text-xs text-gray-600 w-52 shrink-0 truncate">{opt.label}</span>
            <div className="flex-1 h-6 bg-gray-100 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full flex items-center justify-end pr-2 transition-all"
                style={{ width: `${opt.percent}%` }}
                role="progressbar"
                aria-valuenow={opt.percent}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-label={`${opt.label}: ${opt.percent}%`}
              >
                <span className="text-xs text-white font-medium">{opt.value}</span>
              </div>
            </div>
            <span className="text-xs text-gray-500 w-8 text-right shrink-0">{opt.percent}%</span>
          </div>
        ))}
      </div>
    </div>
  )
}

function RatingQuestion({ question }) {
  return (
    <div className="bg-white rounded-xl border-2 border-gray-200 p-5">
      <h3 className="text-sm font-semibold text-gray-800 mb-4">
        {question.id}. {question.text}
      </h3>
      <div className="space-y-2">
        {question.options.map((opt) => (
          <div key={opt.label} className="flex items-center gap-3">
            <span className="text-xs text-gray-600 w-12 shrink-0">{opt.label}</span>
            <div className="flex-1 h-5 bg-gray-100 rounded-full overflow-hidden">
              <div
                className={`h-full ${opt.color} rounded-full transition-all`}
                style={{ width: `${opt.percent}%` }}
                role="progressbar"
                aria-valuenow={opt.percent}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-label={`${opt.label}: ${opt.percent}%`}
              />
            </div>
            <span className="text-xs text-gray-500 w-8 text-right shrink-0">{opt.percent}%</span>
          </div>
        ))}
      </div>
    </div>
  )
}

function TextQuestion({ question }) {
  const [expanded, setExpanded] = useState(false)
  const preview = question.sampleResponses?.slice(0, 2) || []
  const rest    = question.sampleResponses?.slice(2)    || []

  return (
    <div className="bg-white rounded-xl border-2 border-gray-200 p-5">
      <h3 className="text-sm font-semibold text-gray-800 mb-1">
        {question.id}. {question.text}
      </h3>
      <p className="text-xs text-gray-400 mb-3">{question.responses} text responses received</p>

      {preview.length > 0 ? (
        <div className="space-y-2">
          {preview.map((resp, i) => (
            <div key={i} className="bg-gray-50 rounded-lg px-4 py-3 text-sm text-gray-700 border border-gray-100">
              "{resp}"
            </div>
          ))}
          {rest.length > 0 && (
            <>
              {expanded && rest.map((resp, i) => (
                <div key={i} className="bg-gray-50 rounded-lg px-4 py-3 text-sm text-gray-700 border border-gray-100">
                  "{resp}"
                </div>
              ))}
              <button
                onClick={() => setExpanded(!expanded)}
                className="flex items-center gap-1 text-xs text-blue-600 hover:underline mt-1"
              >
                <ChevronDown className={`w-3.5 h-3.5 transition-transform ${expanded ? 'rotate-180' : ''}`} aria-hidden="true" />
                {expanded ? 'Show less' : `View ${rest.length} more response${rest.length > 1 ? 's' : ''}`}
              </button>
            </>
          )}
        </div>
      ) : (
        <button className="text-xs text-blue-600 hover:underline">View all responses →</button>
      )}
    </div>
  )
}

export function SurveyDetail() {
  const navigate = useNavigate()
  const s = surveyDetail

  const stats = [
    { label: 'Total Responses', value: s.totalResponses, sub: `of ${s.targetResponses} target`, icon: Users,      iconBg: 'bg-blue-50',   iconColor: 'text-blue-500',   delay: 0 },
    { label: 'Response Rate',   value: `${s.responseRate}%`,                                     icon: TrendingUp, iconBg: 'bg-green-50',  iconColor: 'text-green-500',  delay: 0.05 },
    { label: 'Total Questions', value: s.totalQuestions,  sub: 'Survey questions',               icon: FileText,   iconBg: 'bg-purple-50', iconColor: 'text-purple-500', delay: 0.1 },
    { label: 'Survey Period',   value: s.surveyPeriod,    sub: 'Active period',                  icon: Calendar,   iconBg: 'bg-orange-50', iconColor: 'text-orange-500', delay: 0.15 },
  ]

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate('/admin/surveys')}
            aria-label="Back to surveys"
            className="w-9 h-9 flex items-center justify-center rounded-lg hover:bg-gray-100 text-gray-600 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" aria-hidden="true" />
          </button>
          <div>
            <h1 className="text-xl font-bold text-gray-900">{s.title}</h1>
            <p className="text-sm text-gray-500">Survey Results & Analytics</p>
          </div>
        </div>
        <button className="flex items-center gap-2 bg-gradient-to-r from-blue-600 to-indigo-600 hover:shadow-lg text-white text-sm font-medium px-4 py-2 rounded-lg transition-all">
          <Download className="w-4 h-4" aria-hidden="true" />
          Export Results
        </button>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-4 gap-4">
        {stats.map((stat) => (
          <StatCard key={stat.label} {...stat} />
        ))}
      </div>

      {/* Survey info */}
      <div className="bg-white rounded-xl border-2 border-gray-200 p-6">
        <h2 className="text-base font-semibold text-gray-900 mb-4">Survey Information</h2>
        <div className="grid grid-cols-2 gap-y-4 gap-x-8">
          {[
            { label: 'Target Audience', value: s.targetAudience },
            { label: 'Created By',      value: s.createdBy },
            { label: 'Created Date',    value: s.createdDate },
            { label: 'Reminder Days',   value: s.reminderDays },
          ].map(({ label, value }) => (
            <div key={label}>
              <p className="text-xs text-gray-500">{label}</p>
              <p className="text-sm font-semibold text-gray-800 mt-0.5">{value}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Response analysis */}
      <div>
        <h2 className="text-base font-semibold text-gray-900 mb-4">Response Analysis</h2>
        <div className="space-y-4">
          {s.questions.map((q) => {
            if (q.type === 'text')   return <TextQuestion   key={q.id} question={q} />
            if (q.type === 'bar')    return <BarQuestion    key={q.id} question={q} />
            if (q.type === 'rating') return <RatingQuestion key={q.id} question={q} />
            return null
          })}
        </div>
      </div>
    </div>
  )
}
