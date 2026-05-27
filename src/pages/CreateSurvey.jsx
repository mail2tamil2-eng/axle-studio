import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'motion/react'
import { toast } from 'sonner'
import {
  ArrowLeft, Plus, Trash2, GripVertical, ChevronDown,
  CheckSquare, List, Star, AlignLeft, Calendar, Clock,
  Save, Send, FileText, Users, Building2, UserCircle,
} from 'lucide-react'

const QUESTION_TYPES = [
  { id: 'mcq-single',   icon: CheckSquare, label: 'Multiple Choice (Single)',   sub: 'Single selection' },
  { id: 'mcq-multiple', icon: List,        label: 'Multiple Choice (Multiple)', sub: 'Multiple selections' },
  { id: 'dropdown',     icon: ChevronDown, label: 'Dropdown',                   sub: 'Select from dropdown' },
  { id: 'rating',       icon: Star,        label: 'Rating Scale',               sub: '1–5 or custom scale' },
  { id: 'open-ended',   icon: AlignLeft,   label: 'Open-ended',                 sub: 'Text response' },
  { id: 'date',         icon: Calendar,    label: 'Date Picker',                sub: 'Select a date' },
  { id: 'time',         icon: Clock,       label: 'Time Picker',                sub: 'Select a time' },
]

const AVAILABLE_COHORTS = [
  { id: 'c1', name: 'React Fundamentals - Batch 2026' },
  { id: 'c2', name: 'Advanced TypeScript - Q2 2026' },
  { id: 'c3', name: 'DevOps Engineering - Spring 2026' },
  { id: 'c4', name: 'UI/UX Design Bootcamp' },
  { id: 'c5', name: 'Data Science Essentials' },
]

const AVAILABLE_DEPARTMENTS = [
  { id: 'd1', name: 'Engineering' },
  { id: 'd2', name: 'Product Management' },
  { id: 'd3', name: 'Design' },
  { id: 'd4', name: 'Sales' },
  { id: 'd5', name: 'Marketing' },
  { id: 'd6', name: 'Human Resources' },
  { id: 'd7', name: 'Finance' },
  { id: 'd8', name: 'Operations' },
]

const AVAILABLE_ROLES = [
  { id: 'r1', name: 'Software Engineer' },
  { id: 'r2', name: 'Senior Software Engineer' },
  { id: 'r3', name: 'Team Lead' },
  { id: 'r4', name: 'Product Manager' },
  { id: 'r5', name: 'UI/UX Designer' },
  { id: 'r6', name: 'Data Analyst' },
  { id: 'r7', name: 'DevOps Engineer' },
  { id: 'r8', name: 'QA Engineer' },
]

const AVAILABLE_LEARNERS = [
  { id: 'u1', name: 'John Smith',      email: 'john.smith@company.com',    department: 'Engineering' },
  { id: 'u2', name: 'Sarah Johnson',   email: 'sarah.j@company.com',       department: 'Design' },
  { id: 'u3', name: 'Michael Chen',    email: 'michael.chen@company.com',  department: 'Engineering' },
  { id: 'u4', name: 'Emily Davis',     email: 'emily.davis@company.com',   department: 'Product Management' },
  { id: 'u5', name: 'Robert Williams', email: 'robert.w@company.com',      department: 'Sales' },
  { id: 'u6', name: 'Jessica Brown',   email: 'jessica.brown@company.com', department: 'Marketing' },
  { id: 'u7', name: 'David Lee',       email: 'david.lee@company.com',     department: 'Engineering' },
  { id: 'u8', name: 'Amanda Martinez', email: 'amanda.m@company.com',      department: 'Human Resources' },
]

const DESIGNATIONS = {
  IT:         ['Frontend Developer', 'Backend Developer', 'Full Stack Developer', 'Database Administrator', 'DevOps Engineer', 'UI/UX Designer'],
  HR:         ['HR Manager', 'Talent Acquisition Specialist', 'HR Business Partner', 'Payroll Executive'],
  Finance:    ['Financial Analyst', 'Accountant', 'Senior Accountant', 'Finance Manager'],
  Operations: ['Operations Manager', 'Business Analyst', 'Project Manager', 'Process Executive'],
  Sales:      ['Sales Executive', 'Account Manager', 'Business Development Manager', 'Sales Lead'],
}

const MANAGERS = [
  'abhinav.kumar2@test.com',
  'abinayasri9312@gmail.com',
  'admin.productlive@nts.in',
  'anitha.hr@company.com',
  'deepak.ops@company.com',
  'meena.finance@company.com',
]

function newQuestion(type) {
  const hasOptions = type.includes('mcq') || type === 'dropdown'
  return {
    id: `q-${Date.now()}-${Math.random()}`,
    type,
    title: '',
    description: '',
    required: false,
    options: hasOptions ? ['Option 1', 'Option 2'] : undefined,
    ratingScale: type === 'rating' ? 5 : undefined,
  }
}

function QuestionCard({ question, onUpdate, onDelete }) {
  const typeInfo = QUESTION_TYPES.find((t) => t.id === question.type)
  const Icon = typeInfo?.icon || FileText

  const updateOption = (i, val) => {
    const opts = [...question.options]
    opts[i] = val
    onUpdate({ options: opts })
  }

  const removeOption = (i) => onUpdate({ options: question.options.filter((_, idx) => idx !== i) })
  const addOption    = ()    => onUpdate({ options: [...question.options, `Option ${question.options.length + 1}`] })

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white rounded-xl border-2 border-gray-200 p-6 mb-4"
    >
      <div className="flex items-start gap-4">
        <div className="pt-2">
          <GripVertical className="w-5 h-5 text-gray-400 cursor-move" aria-hidden="true" />
        </div>
        <div className="flex-1 min-w-0">
          {/* Title */}
          <div className="flex items-center gap-3 mb-3">
            <Icon className="w-5 h-5 text-gray-500 shrink-0" aria-hidden="true" />
            <input
              type="text"
              value={question.title}
              onChange={(e) => onUpdate({ title: e.target.value })}
              placeholder="Enter your question"
              aria-label="Question title"
              className="flex-1 text-base font-medium border-b-2 border-gray-200 focus:border-blue-500 outline-none py-2"
            />
          </div>
          <input
            type="text"
            value={question.description}
            onChange={(e) => onUpdate({ description: e.target.value })}
            placeholder="Add description (optional)"
            aria-label="Question description"
            className="w-full text-sm text-gray-600 border-b border-gray-200 focus:border-blue-500 outline-none py-2 mb-4"
          />

          {/* MCQ / Dropdown options */}
          {(question.type.includes('mcq') || question.type === 'dropdown') && (
            <div className="space-y-2 mb-4">
              {question.options.map((opt, i) => (
                <div key={i} className="flex items-center gap-2">
                  {question.type === 'mcq-single'   && <div className="w-4 h-4 rounded-full border-2 border-gray-300 shrink-0" />}
                  {question.type === 'mcq-multiple'  && <div className="w-4 h-4 rounded border-2 border-gray-300 shrink-0" />}
                  {question.type === 'dropdown'      && <span className="text-xs text-gray-400 shrink-0">{i + 1}.</span>}
                  <input
                    type="text"
                    value={opt}
                    onChange={(e) => updateOption(i, e.target.value)}
                    aria-label={`Option ${i + 1}`}
                    className="flex-1 px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-sm"
                  />
                  {question.options.length > 2 && (
                    <button
                      aria-label={`Remove option ${i + 1}`}
                      onClick={() => removeOption(i)}
                      className="p-1.5 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                    >
                      <Trash2 className="w-4 h-4" aria-hidden="true" />
                    </button>
                  )}
                </div>
              ))}
              <button onClick={addOption} className="text-sm text-blue-600 hover:text-blue-700 font-medium">
                + Add Option
              </button>
            </div>
          )}

          {/* Rating */}
          {question.type === 'rating' && (
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">Rating Scale</label>
              <select
                value={question.ratingScale || 5}
                onChange={(e) => onUpdate({ ratingScale: parseInt(e.target.value) })}
                className="px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-sm"
              >
                <option value={3}>1 to 3</option>
                <option value={5}>1 to 5</option>
                <option value={10}>1 to 10</option>
              </select>
              <div className="flex gap-2 mt-3">
                {Array.from({ length: question.ratingScale || 5 }, (_, i) => (
                  <div key={i} className="flex flex-col items-center">
                    <Star className="w-6 h-6 text-yellow-400 fill-yellow-400" aria-hidden="true" />
                    <span className="text-xs text-gray-500 mt-0.5">{i + 1}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Open-ended */}
          {question.type === 'open-ended' && (
            <textarea disabled placeholder="Respondent will type their answer here..."
              className="w-full px-3 py-2 border border-gray-200 rounded-lg resize-none h-20 bg-gray-50 text-sm text-gray-400 mb-4"
            />
          )}

          {question.type === 'date' && (
            <input type="date" disabled className="px-3 py-2 border border-gray-200 rounded-lg bg-gray-50 mb-4" />
          )}
          {question.type === 'time' && (
            <input type="time" disabled className="px-3 py-2 border border-gray-200 rounded-lg bg-gray-50 mb-4" />
          )}

          {/* Required */}
          <div className="flex items-center gap-2 pt-4 border-t border-gray-100">
            <input
              type="checkbox"
              id={`req-${question.id}`}
              checked={question.required}
              onChange={(e) => onUpdate({ required: e.target.checked })}
              className="w-4 h-4 text-blue-600 rounded"
            />
            <label htmlFor={`req-${question.id}`} className="text-sm text-gray-700 cursor-pointer">Required</label>
          </div>
        </div>

        <button
          aria-label="Delete question"
          onClick={onDelete}
          className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors shrink-0"
        >
          <Trash2 className="w-5 h-5" aria-hidden="true" />
        </button>
      </div>
    </motion.div>
  )
}

export function CreateSurvey() {
  const navigate = useNavigate()

  // Survey info
  const [title, setTitle]             = useState('')
  const [description, setDescription] = useState('')
  const [questions, setQuestions]     = useState([])
  const [showTypeMenu, setShowTypeMenu] = useState(false)

  // Schedule
  const [startDate, setStartDate] = useState('')
  const [endDate, setEndDate]     = useState('')

  // Audience
  const [targetAudience, setTargetAudience]       = useState('all')
  const [selectedCohorts, setSelectedCohorts]     = useState([])
  const [selectedLearners, setSelectedLearners]   = useState([])
  const [selectedDepts, setSelectedDepts]         = useState([])
  const [selectedRoles, setSelectedRoles]         = useState([])
  const [learnerSearch, setLearnerSearch]         = useState('')
  const [excludedLearners, setExcludedLearners]   = useState([])
  const [exclusionSearch, setExclusionSearch]     = useState('')
  const [showExclusionDD, setShowExclusionDD]     = useState(false)

  // Profile field cascade
  const [profileField, setProfileField]                     = useState(null)
  const [showProfileDD, setShowProfileDD]                   = useState(false)
  const [selectedDesignation, setSelectedDesignation]       = useState(null)
  const [showDesignationDD, setShowDesignationDD]           = useState(false)
  const [selectedManager, setSelectedManager]               = useState(null)
  const [managerSearch, setManagerSearch]                   = useState('')
  const [showManagerDD, setShowManagerDD]                   = useState(false)

  // Other settings
  const [reminderDays, setReminderDays]     = useState(3)
  const [saveAsTemplate, setSaveAsTemplate] = useState(false)

  const filteredLearners    = AVAILABLE_LEARNERS.filter((l) =>
    l.name.toLowerCase().includes(learnerSearch.toLowerCase()) ||
    l.email.toLowerCase().includes(learnerSearch.toLowerCase())
  )
  const filteredExclusions  = AVAILABLE_LEARNERS.filter((l) =>
    l.name.toLowerCase().includes(exclusionSearch.toLowerCase()) ||
    l.email.toLowerCase().includes(exclusionSearch.toLowerCase())
  )
  const filteredManagers    = MANAGERS.filter((m) => m.toLowerCase().includes(managerSearch.toLowerCase()))

  const toggle = (setter, id) =>
    setter((prev) => prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id])

  const addQuestion = (type) => {
    setQuestions((q) => [...q, newQuestion(type)])
    setShowTypeMenu(false)
  }

  const updateQuestion = (id, updates) =>
    setQuestions((q) => q.map((item) => item.id === id ? { ...item, ...updates } : item))

  const deleteQuestion = (id) => setQuestions((q) => q.filter((item) => item.id !== id))

  const loadDefaultTemplate = () => {
    setTitle('Training Need Analysis')
    setDescription('Assess training needs and skill gaps across the organization')
    setQuestions([
      { id: 'q-d1', type: 'open-ended',   title: 'What is your current job role/designation?', description: '', required: true },
      { id: 'q-d2', type: 'open-ended',   title: 'Which department do you belong to?',          description: '', required: true },
      { id: 'q-d3', type: 'mcq-multiple', title: 'Which area do you feel you need the most training in?', description: '', required: true,
        options: ['Technical / Job-specific skills', 'Soft skills (communication, leadership, teamwork)', 'Compliance & regulatory knowledge', 'Digital tools & technology', 'Management & supervisory skills'] },
      { id: 'q-d4', type: 'mcq-single',   title: 'In the past 12 months, have you faced a challenge at work due to lack of training?', description: '', required: true,
        options: ['Yes, frequently', 'Yes, occasionally', 'Rarely', 'No'] },
      { id: 'q-d5', type: 'mcq-multiple', title: 'What is your preferred training delivery format?', description: '', required: true,
        options: ['Classroom Training', 'Virtual Training', 'E Learning'] },
      { id: 'q-d6', type: 'open-ended',   title: 'What specific skills or knowledge do you feel are missing in your current role?', description: '', required: false },
      { id: 'q-d7', type: 'open-ended',   title: 'What training programs have you attended in the past, and how useful were they?', description: '', required: false },
      { id: 'q-d8', type: 'open-ended',   title: "Is there anything else you'd like to share regarding your training and development needs?", description: '', required: false },
    ])
    toast.success('Default template loaded')
  }

  const handleSave = (status) => {
    if (!title.trim()) { toast.error('Survey title is required'); return }
    if (questions.length === 0) { toast.error('Please add at least one question'); return }
    for (const q of questions) {
      if (!q.title.trim()) { toast.error('All questions must have a title'); return }
      if ((q.type.includes('mcq') || q.type === 'dropdown') && (!q.options || q.options.length < 2)) {
        toast.error('Choice questions must have at least 2 options'); return
      }
    }
    if ((status === 'scheduled' || status === 'active') && (!startDate || !endDate)) {
      toast.error('Please set start and end dates'); return
    }
    if (startDate && endDate && new Date(startDate) >= new Date(endDate)) {
      toast.error('End date must be after start date'); return
    }
    const msg = status === 'active' ? 'Survey published successfully!' :
                status === 'scheduled' ? 'Survey scheduled successfully!' :
                'Survey saved as draft'
    toast.success(msg)
    navigate('/admin/surveys')
  }

  const publishStatus = startDate && new Date(startDate) > new Date() ? 'scheduled' : 'active'

  return (
    <div>
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate('/admin/surveys')}
            aria-label="Back to surveys"
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <ArrowLeft className="w-5 h-5 text-gray-600" aria-hidden="true" />
          </button>
          <div>
            <h1 className="text-xl font-bold text-gray-900">Create New Survey</h1>
            <p className="text-sm text-gray-500">Build your training need analysis survey</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          {questions.length === 0 && (
            <button
              onClick={loadDefaultTemplate}
              className="px-4 py-2 border-2 border-purple-300 text-purple-700 rounded-lg hover:bg-purple-50 transition-all font-medium text-sm"
            >
              Load Default Template
            </button>
          )}
          <button
            onClick={() => handleSave('draft')}
            className="flex items-center gap-2 px-4 py-2 border-2 border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-all font-medium text-sm"
          >
            <Save className="w-4 h-4" aria-hidden="true" />
            Save as Draft
          </button>
          <button
            onClick={() => handleSave(publishStatus)}
            className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-lg hover:shadow-lg transition-all font-medium text-sm"
          >
            <Send className="w-4 h-4" aria-hidden="true" />
            {publishStatus === 'scheduled' ? 'Schedule Survey' : 'Publish Survey'}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-[1fr_320px] gap-6 items-start">
        {/* Left — Builder */}
        <div>
          {/* Survey info */}
          <div className="bg-white rounded-xl border-2 border-gray-200 p-6 mb-6">
            <h2 className="text-base font-bold text-gray-900 mb-4">Survey Information</h2>
            <div className="space-y-4">
              <div>
                <label htmlFor="survey-title" className="block text-sm font-semibold text-gray-700 mb-2">
                  Survey Title <span className="text-red-500" aria-hidden="true">*</span>
                </label>
                <input
                  id="survey-title"
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g., Training Need Analysis - Q2 2026"
                  className="w-full px-4 py-2.5 border-2 border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                />
              </div>
              <div>
                <label htmlFor="survey-desc" className="block text-sm font-semibold text-gray-700 mb-2">Description</label>
                <textarea
                  id="survey-desc"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Brief description of the survey purpose..."
                  rows={3}
                  className="w-full px-4 py-2.5 border-2 border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 resize-none"
                />
              </div>
            </div>
          </div>

          {/* Questions */}
          <div>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-base font-bold text-gray-900">Questions</h2>
              <div className="relative">
                <button
                  onClick={() => setShowTypeMenu((v) => !v)}
                  aria-haspopup="true"
                  aria-expanded={showTypeMenu}
                  className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors font-medium text-sm"
                >
                  <Plus className="w-4 h-4" aria-hidden="true" />
                  Add Question
                </button>
                {showTypeMenu && (
                  <>
                    <div className="fixed inset-0 z-10" onClick={() => setShowTypeMenu(false)} />
                    <div role="menu" aria-label="Question types" className="absolute right-0 mt-2 w-72 bg-white rounded-xl shadow-xl border-2 border-gray-200 py-1 z-20 overflow-hidden">
                      {QUESTION_TYPES.map(({ id, icon: TIcon, label, sub }) => (
                        <button
                          key={id}
                          role="menuitem"
                          onClick={() => addQuestion(id)}
                          className="w-full flex items-start gap-3 px-4 py-3 hover:bg-gray-50 text-left transition-colors"
                        >
                          <TIcon className="w-5 h-5 text-gray-500 mt-0.5 shrink-0" aria-hidden="true" />
                          <div>
                            <p className="text-sm font-medium text-gray-900">{label}</p>
                            <p className="text-xs text-gray-400">{sub}</p>
                          </div>
                        </button>
                      ))}
                    </div>
                  </>
                )}
              </div>
            </div>

            {questions.length === 0 ? (
              <div className="bg-white rounded-xl border-2 border-dashed border-gray-300 p-12 text-center">
                <FileText className="w-12 h-12 text-gray-300 mx-auto mb-3" aria-hidden="true" />
                <p className="text-gray-500 font-medium mb-1">No questions added yet</p>
                <p className="text-sm text-gray-400 mb-4">Click "Add Question" to start building your survey</p>
                <button
                  onClick={loadDefaultTemplate}
                  className="px-5 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg transition-colors font-medium text-sm"
                >
                  Or Load Default Template (8 Questions)
                </button>
              </div>
            ) : (
              questions.map((q) => (
                <QuestionCard
                  key={q.id}
                  question={q}
                  onUpdate={(updates) => updateQuestion(q.id, updates)}
                  onDelete={() => deleteQuestion(q.id)}
                />
              ))
            )}
          </div>
        </div>

        {/* Right — Settings */}
        <div className="space-y-6">
          {/* Schedule */}
          <div className="bg-white rounded-xl border-2 border-gray-200 p-6">
            <h3 className="text-base font-bold text-gray-900 mb-4">Schedule</h3>
            <div className="space-y-4">
              {[
                { id: 'start-date', label: 'Start Date', val: startDate, set: setStartDate },
                { id: 'end-date',   label: 'End Date',   val: endDate,   set: setEndDate },
              ].map(({ id, label, val, set }) => (
                <div key={id}>
                  <label htmlFor={id} className="block text-sm font-semibold text-gray-700 mb-2">
                    {label} <span className="text-red-500" aria-hidden="true">*</span>
                  </label>
                  <input
                    id={id}
                    type="date"
                    value={val}
                    onChange={(e) => set(e.target.value)}
                    className="w-full px-3 py-2 border-2 border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Target Audience */}
          <div className="bg-white rounded-xl border-2 border-gray-200 p-6">
            <h3 className="text-base font-bold text-gray-900 mb-4">Target Audience</h3>
            <div className="space-y-4">
              <div>
                <label htmlFor="send-to" className="block text-sm font-semibold text-gray-700 mb-2">Send To</label>
                <select
                  id="send-to"
                  value={targetAudience}
                  onChange={(e) => setTargetAudience(e.target.value)}
                  className="w-full px-3 py-2 border-2 border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 bg-white"
                >
                  <option value="all">All Learners</option>
                  <option value="cohort">Specific Cohort(s)</option>
                  <option value="individual">Individual Learner(s)</option>
                  <option value="department">By Department</option>
                  <option value="role">By Role</option>
                </select>
              </div>

              {/* Cohort selection */}
              {targetAudience === 'cohort' && (
                <div className="bg-gray-50 border-2 border-gray-200 rounded-lg p-4">
                  <p className="text-sm font-semibold text-gray-700 mb-3">Select Cohorts ({selectedCohorts.length} selected)</p>
                  <div className="space-y-2 max-h-48 overflow-y-auto">
                    {AVAILABLE_COHORTS.map((c) => (
                      <label key={c.id} className="flex items-center gap-3 p-2 hover:bg-white rounded-lg cursor-pointer transition-colors">
                        <input type="checkbox" checked={selectedCohorts.includes(c.id)} onChange={() => toggle(setSelectedCohorts, c.id)} className="w-4 h-4 text-blue-600 rounded" />
                        <span className="text-sm text-gray-700">{c.name}</span>
                      </label>
                    ))}
                  </div>
                </div>
              )}

              {/* Individual learners */}
              {targetAudience === 'individual' && (
                <div className="bg-gray-50 border-2 border-gray-200 rounded-lg p-4">
                  <p className="text-sm font-semibold text-gray-700 mb-3">Select Learners ({selectedLearners.length} selected)</p>
                  <input
                    type="text" placeholder="Search by name or email..." value={learnerSearch}
                    onChange={(e) => setLearnerSearch(e.target.value)}
                    className="w-full px-3 py-2 border-2 border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 mb-3 bg-white text-sm"
                  />
                  <div className="space-y-2 max-h-64 overflow-y-auto">
                    {filteredLearners.map((l) => (
                      <label key={l.id} className="flex items-center gap-3 p-2 hover:bg-white rounded-lg cursor-pointer transition-colors">
                        <input type="checkbox" checked={selectedLearners.includes(l.id)} onChange={() => toggle(setSelectedLearners, l.id)} className="w-4 h-4 text-blue-600 rounded" />
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-gray-900">{l.name}</p>
                          <p className="text-xs text-gray-500 truncate">{l.email}</p>
                        </div>
                        <span className="text-xs text-gray-400 px-2 py-0.5 bg-gray-100 rounded shrink-0">{l.department}</span>
                      </label>
                    ))}
                  </div>
                </div>
              )}

              {/* Department */}
              {targetAudience === 'department' && (
                <div className="bg-gray-50 border-2 border-gray-200 rounded-lg p-4">
                  <p className="text-sm font-semibold text-gray-700 mb-3">Select Departments ({selectedDepts.length} selected)</p>
                  <div className="space-y-2 max-h-48 overflow-y-auto">
                    {AVAILABLE_DEPARTMENTS.map((d) => (
                      <label key={d.id} className="flex items-center gap-3 p-2 hover:bg-white rounded-lg cursor-pointer transition-colors">
                        <input type="checkbox" checked={selectedDepts.includes(d.id)} onChange={() => toggle(setSelectedDepts, d.id)} className="w-4 h-4 text-blue-600 rounded" />
                        <Building2 className="w-4 h-4 text-gray-400" aria-hidden="true" />
                        <span className="text-sm text-gray-700">{d.name}</span>
                      </label>
                    ))}
                  </div>
                </div>
              )}

              {/* Role */}
              {targetAudience === 'role' && (
                <div className="bg-gray-50 border-2 border-gray-200 rounded-lg p-4">
                  <p className="text-sm font-semibold text-gray-700 mb-3">Select Roles ({selectedRoles.length} selected)</p>
                  <div className="space-y-2 max-h-48 overflow-y-auto">
                    {AVAILABLE_ROLES.map((r) => (
                      <label key={r.id} className="flex items-center gap-3 p-2 hover:bg-white rounded-lg cursor-pointer transition-colors">
                        <input type="checkbox" checked={selectedRoles.includes(r.id)} onChange={() => toggle(setSelectedRoles, r.id)} className="w-4 h-4 text-blue-600 rounded" />
                        <UserCircle className="w-4 h-4 text-gray-400" aria-hidden="true" />
                        <span className="text-sm text-gray-700">{r.name}</span>
                      </label>
                    ))}
                  </div>
                </div>
              )}

              {/* Profile Field cascade */}
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <label className="text-sm font-semibold text-gray-700">Profile Field</label>
                  <span className="text-xs px-2 py-0.5 bg-gray-100 text-gray-500 rounded-full font-medium">Optional</span>
                </div>
                <div className="relative">
                  <button
                    onClick={() => setShowProfileDD(!showProfileDD)}
                    className="w-full px-3 py-2 border-2 border-gray-200 rounded-lg text-left flex items-center justify-between bg-white hover:bg-gray-50 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                  >
                    <span className={`text-sm ${profileField ? 'text-gray-900' : 'text-gray-400'}`}>
                      {profileField === 'all' ? 'All Users' : profileField === 'designation' ? 'Designation' : profileField === 'reporting-manager' ? 'Reporting Manager' : 'Select a profile field...'}
                    </span>
                    <ChevronDown className={`w-4 h-4 text-gray-400 transition-transform ${showProfileDD ? 'rotate-180' : ''}`} aria-hidden="true" />
                  </button>
                  {showProfileDD && (
                    <>
                      <div className="fixed inset-0 z-10" onClick={() => setShowProfileDD(false)} />
                      <div className="absolute top-full left-0 right-0 mt-1 bg-white border-2 border-blue-400 rounded-lg shadow-lg z-20 overflow-hidden">
                        {[{ val: 'all', label: 'All Users' }, { val: 'designation', label: 'Designation' }, { val: 'reporting-manager', label: 'Reporting Manager' }].map((opt) => (
                          <button
                            key={opt.val}
                            onClick={() => { setProfileField(opt.val); setSelectedDesignation(null); setSelectedManager(null); setManagerSearch(''); setShowProfileDD(false) }}
                            className={`w-full text-left px-4 py-3 text-sm transition-colors ${profileField === opt.val ? 'bg-gray-700 text-white' : 'text-blue-600 hover:bg-gray-50'}`}
                          >
                            {opt.label}
                          </button>
                        ))}
                      </div>
                    </>
                  )}
                </div>

                {/* Designation sub-field */}
                {profileField === 'designation' && (
                  <div className="mt-3">
                    <label className="block text-sm font-medium text-gray-600 mb-1">Designation:</label>
                    <div className="relative">
                      <button
                        onClick={() => setShowDesignationDD(!showDesignationDD)}
                        className="w-full px-3 py-2 border-2 border-gray-200 rounded-lg text-left flex items-center justify-between bg-white hover:bg-gray-50 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                      >
                        <span className={`text-sm ${selectedDesignation ? 'text-gray-900' : 'text-gray-400'}`}>
                          {selectedDesignation ?? 'Select designation...'}
                        </span>
                        <ChevronDown className={`w-4 h-4 text-gray-400 transition-transform ${showDesignationDD ? 'rotate-180' : ''}`} aria-hidden="true" />
                      </button>
                      {showDesignationDD && (
                        <>
                          <div className="fixed inset-0 z-10" onClick={() => setShowDesignationDD(false)} />
                          <div className="absolute top-full left-0 right-0 mt-1 bg-white border-2 border-blue-400 rounded-lg shadow-lg z-20 overflow-hidden max-h-64 overflow-y-auto">
                            {Object.entries(DESIGNATIONS).map(([cat, titles]) => (
                              <div key={cat}>
                                <p className="px-4 py-1.5 text-xs font-semibold text-gray-400 uppercase tracking-wide bg-gray-50 border-b border-gray-100">{cat}</p>
                                {titles.map((t) => (
                                  <button
                                    key={t}
                                    onClick={() => { setSelectedDesignation(t); setShowDesignationDD(false) }}
                                    className={`w-full text-left px-4 py-2.5 text-sm transition-colors ${selectedDesignation === t ? 'bg-gray-700 text-white' : 'text-gray-700 hover:bg-gray-50'}`}
                                  >
                                    {t}
                                  </button>
                                ))}
                              </div>
                            ))}
                          </div>
                        </>
                      )}
                    </div>
                  </div>
                )}

                {/* Reporting Manager sub-field */}
                {profileField === 'reporting-manager' && (
                  <div className="mt-3">
                    <label className="block text-sm font-medium text-gray-600 mb-1">Reporting Manager:</label>
                    <div className="relative">
                      <input
                        type="text"
                        value={selectedManager ?? managerSearch}
                        onChange={(e) => { setManagerSearch(e.target.value); setSelectedManager(null); setShowManagerDD(true) }}
                        onFocus={() => setShowManagerDD(true)}
                        placeholder="Search by email..."
                        className="w-full px-3 py-2 border-2 border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 bg-white text-sm"
                      />
                      {showManagerDD && filteredManagers.length > 0 && (
                        <>
                          <div className="fixed inset-0 z-10" onClick={() => setShowManagerDD(false)} />
                          <div className="absolute top-full left-0 right-0 mt-1 bg-white border-2 border-blue-400 rounded-lg shadow-lg z-20 overflow-hidden">
                            {filteredManagers.map((email) => (
                              <button
                                key={email}
                                onClick={() => { setSelectedManager(email); setManagerSearch(''); setShowManagerDD(false) }}
                                className={`w-full text-left px-4 py-2.5 text-sm transition-colors ${selectedManager === email ? 'bg-gray-700 text-white' : 'text-gray-700 hover:bg-gray-50'}`}
                              >
                                {email}
                              </button>
                            ))}
                          </div>
                        </>
                      )}
                    </div>
                  </div>
                )}
              </div>

              {/* Exclusions */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Exclusions (Don't Notify)</label>
                <div className="relative">
                  <button
                    onClick={() => setShowExclusionDD(!showExclusionDD)}
                    className="w-full px-3 py-2 border-2 border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-left bg-white hover:bg-gray-50 transition-colors"
                  >
                    {excludedLearners.length > 0
                      ? <span className="text-sm text-gray-900">{excludedLearners.length} learner(s) excluded</span>
                      : <span className="text-sm text-gray-400">Select learners to exclude...</span>
                    }
                  </button>
                  {showExclusionDD && (
                    <>
                      <div className="fixed inset-0 z-10" onClick={() => setShowExclusionDD(false)} />
                      <div className="absolute top-full left-0 right-0 mt-2 bg-white border-2 border-gray-200 rounded-lg shadow-lg z-20 max-h-80 overflow-hidden">
                        <div className="p-3 border-b border-gray-200">
                          <input
                            type="text" placeholder="Search learners..." value={exclusionSearch}
                            onChange={(e) => setExclusionSearch(e.target.value)}
                            onClick={(e) => e.stopPropagation()}
                            className="w-full px-3 py-2 border-2 border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-sm"
                          />
                        </div>
                        <div className="overflow-y-auto max-h-56">
                          {filteredExclusions.map((l) => (
                            <label
                              key={l.id}
                              className="flex items-center gap-3 p-3 hover:bg-gray-50 cursor-pointer transition-colors border-b border-gray-100 last:border-0"
                              onClick={(e) => e.stopPropagation()}
                            >
                              <input
                                type="checkbox"
                                checked={excludedLearners.includes(l.id)}
                                onChange={() => toggle(setExcludedLearners, l.id)}
                                className="w-4 h-4 text-red-600 rounded"
                              />
                              <div className="flex-1 min-w-0">
                                <p className="text-sm font-medium text-gray-900">{l.name}</p>
                                <p className="text-xs text-gray-500 truncate">{l.email}</p>
                              </div>
                              <span className="text-xs text-gray-400 px-2 py-0.5 bg-gray-100 rounded shrink-0">{l.department}</span>
                            </label>
                          ))}
                        </div>
                      </div>
                    </>
                  )}
                </div>
                {excludedLearners.length > 0 && (
                  <p className="text-xs text-gray-500 mt-1">{excludedLearners.length} learner(s) will not receive this survey</p>
                )}
              </div>
            </div>
          </div>

          {/* Reminders */}
          <div className="bg-white rounded-xl border-2 border-gray-200 p-6">
            <h3 className="text-base font-bold text-gray-900 mb-4">Reminders</h3>
            <label htmlFor="reminder-days" className="block text-sm font-semibold text-gray-700 mb-2">
              Send reminder (days before deadline)
            </label>
            <input
              id="reminder-days"
              type="number"
              min={1}
              max={30}
              value={reminderDays}
              onChange={(e) => setReminderDays(parseInt(e.target.value) || 3)}
              className="w-full px-3 py-2 border-2 border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
            />
            <p className="text-xs text-gray-500 mt-1">Automated reminders will be sent to non-respondents</p>
          </div>

          {/* Template */}
          <div className="bg-white rounded-xl border-2 border-gray-200 p-6">
            <h3 className="text-base font-bold text-gray-900 mb-3">Template</h3>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={saveAsTemplate}
                onChange={(e) => setSaveAsTemplate(e.target.checked)}
                className="w-4 h-4 text-blue-600 rounded"
              />
              <span className="text-sm text-gray-700">Save as template for future use</span>
            </label>
          </div>

          {/* Survey Stats */}
          <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl border-2 border-blue-200 p-6">
            <h3 className="text-base font-bold text-blue-900 mb-4">Survey Stats</h3>
            <div className="space-y-3">
              {[
                { label: 'Total Questions',    value: questions.length },
                { label: 'Required Questions', value: questions.filter((q) => q.required).length },
              ].map(({ label, value }) => (
                <div key={label} className="flex items-center justify-between">
                  <span className="text-sm text-blue-700">{label}</span>
                  <span className="text-lg font-bold text-blue-900">{value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
