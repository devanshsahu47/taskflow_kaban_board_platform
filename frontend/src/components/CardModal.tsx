import { X, Copy } from 'lucide-react'
import { useState, useEffect, useCallback } from 'react'
import { Card, Priority, Label, Assignee } from '../types'
import { updateCard as updateCardApi, createCard as createCardApi, deleteCard as deleteCardApi } from '../services/api'
import { useBoardStore } from '../store/useBoardStore'
import { toast } from 'sonner'
import { format } from 'date-fns'

interface CardModalProps {
  isOpen: boolean
  onClose: () => void
  card: Card | null
}

const priorityOptions: { value: Priority; label: string; color: string }[] = [
  { value: 'high', label: 'High', color: 'text-red-600' },
  { value: 'medium', label: 'Medium', color: 'text-yellow-600' },
  { value: 'low', label: 'Low', color: 'text-slate-600' },
]

const allLabels: Label[] = [
  { id: 'l1', name: 'Feature', color: 'blue' },
  { id: 'l2', name: 'Design', color: 'pink' },
  { id: 'l3', name: 'UI', color: 'green' },
  { id: 'l4', name: 'Testing', color: 'orange' },
  { id: 'l5', name: 'DevOps', color: 'violet' },
]

const labelBgClasses: Record<string, string> = {
  blue: 'bg-blue-100 text-blue-700',
  pink: 'bg-pink-100 text-pink-700',
  green: 'bg-green-100 text-green-700',
  orange: 'bg-orange-100 text-orange-700',
  violet: 'bg-violet-100 text-violet-700',
}

function stringToColor(str: string) {
  let hash = 0
  for (let i = 0; i < str.length; i++) {
    hash = str.charCodeAt(i) + ((hash << 5) - hash)
  }
  const colors = ['bg-blue-500', 'bg-pink-500', 'bg-green-500', 'bg-orange-500', 'bg-violet-500', 'bg-yellow-500']
  return colors[Math.abs(hash) % colors.length]
}

export default function CardModal({ isOpen, onClose, card }: CardModalProps) {
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [priority, setPriority] = useState<Priority>('low')
  const [dueDate, setDueDate] = useState('')
  const [labels, setLabels] = useState<Label[]>([])
  const [assigneeName, setAssigneeName] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [isDeleteLoading, setIsDeleteLoading] = useState(false)
  const { updateCard, addCard, deleteCard, activeBoard } = useBoardStore()

  useEffect(() => {
    if (card) {
      setTitle(card.title)
      setDescription(card.description)
      setPriority(card.priority)
      setDueDate(card.dueDate ? format(new Date(card.dueDate), 'yyyy-MM-dd') : '')
      setLabels(card.labels)
      setAssigneeName(card.assignee?.name || '')
    }
  }, [card])

  const handleClose = useCallback(() => {
    onClose()
  }, [onClose])

  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        handleClose()
      }
    },
    [handleClose]
  )

  useEffect(() => {
    if (isOpen) {
      document.addEventListener('keydown', handleKeyDown)
    }
    return () => {
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [isOpen, handleKeyDown])

  const handleSave = async () => {
    if (!card || !activeBoard) return
    setIsLoading(true)
    try {
      let assignee: Assignee | undefined
      if (assigneeName.trim()) {
        const initials = assigneeName
          .trim()
          .split(' ')
          .map((w) => w[0])
          .join('')
          .toUpperCase()
          .slice(0, 2)
        assignee = {
          name: assigneeName.trim(),
          initials,
          color: stringToColor(assigneeName.trim()),
        }
      }
      const data = {
        title,
        description,
        priority,
        dueDate: dueDate ? new Date(dueDate).toISOString() : undefined,
        labels,
        assignee,
      }
      await updateCardApi(card.id, data)
      updateCard(card.id, data)
      toast.success('Card updated!')
      handleClose()
    } catch (error) {
      toast.error('Failed to update card')
    } finally {
      setIsLoading(false)
    }
  }

  const handleCopy = async () => {
    if (!card || !activeBoard) return
    try {
      const newCard = await createCardApi(card.columnId, activeBoard.id, `${title} (Copy)`)
      const data = {
        ...newCard,
        description,
        priority,
        dueDate: dueDate ? new Date(dueDate).toISOString() : undefined,
        labels,
      }
      addCard(data)
      toast.success('Card copied!')
      handleClose()
    } catch (error) {
      toast.error('Failed to copy card')
    }
  }

  const handleDelete = async () => {
    if (!card) return
    setIsDeleteLoading(true)
    try {
      await deleteCardApi(card.id)
      deleteCard(card.id)
      toast.success('Card deleted!')
      handleClose()
    } catch (error) {
      toast.error('Failed to delete card')
    } finally {
      setIsDeleteLoading(false)
    }
  }

  const toggleLabel = (label: Label) => {
    if (labels.some((l) => l.id === label.id)) {
      setLabels(labels.filter((l) => l.id !== label.id))
    } else {
      setLabels([...labels, label])
    }
  }

  if (!isOpen || !card) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm">
      <div className="w-full max-w-lg mx-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl animate-in fade-in zoom-in-95 duration-200">
        <div className="flex items-start justify-between mb-6">
          <h2 className="text-xl font-bold text-slate-900">Edit Card</h2>
          <div className="flex items-center gap-2">
            <button
              onClick={handleCopy}
              className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 transition-colors"
              title="Copy card"
            >
              <Copy className="h-5 w-5" />
            </button>
            <button
              onClick={handleClose}
              className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 transition-colors"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        <div className="space-y-4">
          <div>
            <label className="mb-2 block text-sm font-medium text-slate-600">Title</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full rounded-lg border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm text-slate-900 placeholder-slate-500 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-slate-600">Description</label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={4}
              className="w-full rounded-lg border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm text-slate-900 placeholder-slate-500 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 resize-none"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="mb-2 block text-sm font-medium text-slate-600">Priority</label>
              <select
                value={priority}
                onChange={(e) => setPriority(e.target.value as Priority)}
                className="w-full rounded-lg border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm text-slate-900 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
              >
                {priorityOptions.map((p) => (
                  <option key={p.value} value={p.value}>
                    {p.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-slate-600">Due Date</label>
              <input
                type="date"
                value={dueDate}
                onChange={(e) => setDueDate(e.target.value)}
                className="w-full rounded-lg border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm text-slate-900 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
              />
            </div>
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-slate-600">Assignee</label>
            <div className="flex items-center gap-3">
              {assigneeName.trim() && (
                <div
                  className={`h-10 w-10 rounded-full flex items-center justify-center text-white font-semibold text-sm ${
                    stringToColor(assigneeName.trim())
                  }`}
                >
                  {assigneeName
                    .trim()
                    .split(' ')
                    .map((w) => w[0])
                    .join('')
                    .toUpperCase()
                    .slice(0, 2)}
                </div>
              )}
              <input
                type="text"
                value={assigneeName}
                onChange={(e) => setAssigneeName(e.target.value)}
                placeholder="Enter name"
                className="flex-1 rounded-lg border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm text-slate-900 placeholder-slate-500 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
              />
            </div>
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-slate-600">Labels</label>
            <div className="flex flex-wrap gap-2">
              {allLabels.map((label) => (
                <button
                  key={label.id}
                  type="button"
                  onClick={() => toggleLabel(label)}
                  className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all ${
                    labels.some((l) => l.id === label.id)
                      ? labelBgClasses[label.color]
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  {label.name}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-8 flex items-center justify-between">
          <button
            onClick={handleDelete}
            disabled={isDeleteLoading}
            className="rounded-lg px-4 py-2.5 text-sm font-medium text-red-600 hover:bg-red-50 transition-all transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isDeleteLoading ? 'Deleting...' : 'Delete'}
          </button>
          <div className="flex gap-3">
            <button
              onClick={handleClose}
              className="rounded-lg border border-slate-200 px-4 py-2.5 text-sm font-medium text-slate-600 hover:bg-slate-100 transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={handleSave}
              disabled={isLoading || !title.trim()}
              className="rounded-lg bg-blue-500 px-4 py-2.5 text-sm font-medium text-white transition-all duration-200 hover:bg-blue-600 hover:shadow-md disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? 'Saving...' : 'Save Changes'}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
