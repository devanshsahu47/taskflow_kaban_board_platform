import { X } from 'lucide-react'
import { useState } from 'react'
import { createBoard as createBoardApi } from '../services/api'
import { useBoardStore } from '../store/useBoardStore'
import { toast } from 'sonner'

interface CreateBoardModalProps {
  isOpen: boolean
  onClose: () => void
}

const colors = ['blue', 'pink', 'violet', 'green', 'orange', 'yellow']
const colorClasses: Record<string, string> = {
  blue: 'bg-blue-500',
  pink: 'bg-pink-500',
  violet: 'bg-violet-500',
  green: 'bg-green-500',
  orange: 'bg-orange-500',
  yellow: 'bg-yellow-500',
}

export default function CreateBoardModal({ isOpen, onClose }: CreateBoardModalProps) {
  const [name, setName] = useState('')
  const [color, setColor] = useState('blue')
  const [isLoading, setIsLoading] = useState(false)
  const { addBoard } = useBoardStore()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!name.trim()) return
    setIsLoading(true)
    try {
      const board = await createBoardApi(name.trim(), color)
      addBoard(board)
      toast.success('Board created!')
      onClose()
      setName('')
      setColor('blue')
    } catch (error) {
      toast.error('Failed to create board')
    } finally {
      setIsLoading(false)
    }
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm">
      <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-slate-900">Create New Board</h2>
          <button
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label className="mb-2 block text-sm font-medium text-slate-600">Board Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter board name"
              className="w-full rounded-lg border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm text-slate-900 placeholder-slate-500 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
              autoFocus
            />
          </div>
          <div className="mb-6">
            <label className="mb-3 block text-sm font-medium text-slate-600">Color</label>
            <div className="flex gap-3">
              {colors.map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setColor(c)}
                  className={`h-10 w-10 rounded-full transition-all ${colorClasses[c]} ${
                    color === c ? 'ring-2 ring-offset-2 ring-offset-white ring-blue-500' : 'opacity-60 hover:opacity-100 hover:scale-110'
                  }`}
                />
              ))}
            </div>
          </div>
          <div className="flex gap-3">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 rounded-lg border border-slate-200 px-4 py-2.5 text-sm font-medium text-slate-600 hover:bg-slate-100 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isLoading || !name.trim()}
              className="flex-1 rounded-lg bg-blue-500 px-4 py-2.5 text-sm font-medium text-white transition-all duration-200 hover:bg-blue-600 hover:shadow-md disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? 'Creating...' : 'Create'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
