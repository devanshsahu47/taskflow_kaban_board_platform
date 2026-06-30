import { Filter, X } from 'lucide-react'
import { useBoardStore } from '../store/useBoardStore'
import { Priority, Label } from '../types'
import { useState } from 'react'

const priorityOptions: { value: Priority; label: string }[] = [
  { value: 'high', label: 'High' },
  { value: 'medium', label: 'Medium' },
  { value: 'low', label: 'Low' },
]

const allLabels: Label[] = [
  { id: 'l1', name: 'Feature', color: 'blue' },
  { id: 'l2', name: 'Design', color: 'pink' },
  { id: 'l3', name: 'UI', color: 'green' },
  { id: 'l4', name: 'Testing', color: 'orange' },
  { id: 'l5', name: 'DevOps', color: 'violet' },
]

const dueDateOptions = [
  { value: 'all' as const, label: 'All' },
  { value: 'overdue' as const, label: 'Overdue' },
  { value: 'today' as const, label: 'Due Today' },
  { value: 'week' as const, label: 'Due This Week' },
  { value: 'none' as const, label: 'No Due Date' },
]

export default function FilterBar() {
  const {
    priorityFilters,
    setPriorityFilters,
    labelFilters,
    setLabelFilters,
    dueDateFilter,
    setDueDateFilter,
    searchQuery,
  } = useBoardStore()
  const [showPriorityDropdown, setShowPriorityDropdown] = useState(false)
  const [showLabelDropdown, setShowLabelDropdown] = useState(false)
  const [showDueDateDropdown, setShowDueDateDropdown] = useState(false)

  const hasActiveFilters = priorityFilters.length > 0 || labelFilters.length > 0 || dueDateFilter !== 'all' || searchQuery

  const togglePriority = (priority: Priority) => {
    if (priorityFilters.includes(priority)) {
      setPriorityFilters(priorityFilters.filter((p) => p !== priority))
    } else {
      setPriorityFilters([...priorityFilters, priority])
    }
  }

  const toggleLabel = (labelId: string) => {
    if (labelFilters.includes(labelId)) {
      setLabelFilters(labelFilters.filter((id) => id !== labelId))
    } else {
      setLabelFilters([...labelFilters, labelId])
    }
  }

  const clearFilters = () => {
    setPriorityFilters([])
    setLabelFilters([])
    setDueDateFilter('all')
  }

  return (
    <div className="flex flex-wrap items-center gap-3 pb-4">
      <div className="flex items-center gap-2">
        <Filter className="h-4 w-4 text-slate-500" />
        <span className="text-sm font-medium text-slate-700">Filters:</span>
      </div>

      <div className="relative">
        <button
          onClick={() => setShowPriorityDropdown(!showPriorityDropdown)}
          className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-900 hover:bg-slate-50 hover:border-blue-500 transition-all duration-200 hover:shadow-md"
        >
          Priority
          {priorityFilters.length > 0 && (
            <span className="ml-1 rounded-full bg-blue-500 px-2 py-0.5 text-xs text-white">{priorityFilters.length}</span>
          )}
        </button>
        {showPriorityDropdown && (
          <>
            <div
              className="fixed inset-0 z-10"
              onClick={() => setShowPriorityDropdown(false)}
            />
            <div className="absolute top-full left-0 z-20 mt-2 w-40 rounded-xl border border-slate-200 bg-white p-2 shadow-xl">
              {priorityOptions.map((option) => (
                <label
                  key={option.value}
                  className="flex items-center gap-3 rounded-lg px-3 py-2 cursor-pointer hover:bg-slate-50 transition-colors duration-200"
                >
                  <input
                    type="checkbox"
                    checked={priorityFilters.includes(option.value)}
                    onChange={() => togglePriority(option.value)}
                    className="h-4 w-4 rounded border-slate-300 bg-white text-blue-500 focus:ring-blue-500"
                  />
                  <span className="text-sm text-slate-900">{option.label}</span>
                </label>
              ))}
            </div>
          </>
        )}
      </div>

      <div className="relative">
        <button
          onClick={() => setShowLabelDropdown(!showLabelDropdown)}
          className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-900 hover:bg-slate-50 hover:border-blue-500 transition-all duration-200 hover:shadow-md"
        >
          Labels
          {labelFilters.length > 0 && (
            <span className="ml-1 rounded-full bg-blue-500 px-2 py-0.5 text-xs text-white">{labelFilters.length}</span>
          )}
        </button>
        {showLabelDropdown && (
          <>
            <div
              className="fixed inset-0 z-10"
              onClick={() => setShowLabelDropdown(false)}
            />
            <div className="absolute top-full left-0 z-20 mt-2 w-40 rounded-xl border border-slate-200 bg-white p-2 shadow-xl">
              {allLabels.map((label) => (
                <label
                  key={label.id}
                  className="flex items-center gap-3 rounded-lg px-3 py-2 cursor-pointer hover:bg-slate-50 transition-colors duration-200"
                >
                  <input
                    type="checkbox"
                    checked={labelFilters.includes(label.id)}
                    onChange={() => toggleLabel(label.id)}
                    className="h-4 w-4 rounded border-slate-300 bg-white text-blue-500 focus:ring-blue-500"
                  />
                  <span className="text-sm text-slate-900">{label.name}</span>
                </label>
              ))}
            </div>
          </>
        )}
      </div>

      <div className="relative">
        <button
          onClick={() => setShowDueDateDropdown(!showDueDateDropdown)}
          className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-900 hover:bg-slate-50 hover:border-blue-500 transition-all duration-200 hover:shadow-md"
        >
          Due Date
        </button>
        {showDueDateDropdown && (
          <>
            <div
              className="fixed inset-0 z-10"
              onClick={() => setShowDueDateDropdown(false)}
            />
            <div className="absolute top-full left-0 z-20 mt-2 w-40 rounded-xl border border-slate-200 bg-white p-2 shadow-xl">
              {dueDateOptions.map((option) => (
                <label
                  key={option.value}
                  className="flex items-center gap-3 rounded-lg px-3 py-2 cursor-pointer hover:bg-slate-50 transition-colors duration-200"
                >
                  <input
                    type="radio"
                    name="dueDate"
                    checked={dueDateFilter === option.value}
                    onChange={() => setDueDateFilter(option.value)}
                    className="h-4 w-4 border-slate-300 bg-white text-blue-500 focus:ring-blue-500"
                  />
                  <span className="text-sm text-slate-900">{option.label}</span>
                </label>
              ))}
            </div>
          </>
        )}
      </div>

      {hasActiveFilters && (
        <button
          onClick={clearFilters}
          className="flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium text-red-500 hover:bg-red-50 transition-colors duration-200 hover:shadow-md"
        >
          <X className="h-4 w-4" />
          Clear Filters
        </button>
      )}
    </div>
  )
}
