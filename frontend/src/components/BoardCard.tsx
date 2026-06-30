import { Trash2, Edit2, Check } from 'lucide-react'
import { useState } from 'react'
import { Board } from '../types'
import { useNavigate } from 'react-router-dom'
import { useBoardStore } from '../store/useBoardStore'
import { deleteBoard as deleteBoardApi, updateBoard as updateBoardApi } from '../services/api'
import { toast } from 'sonner'

interface BoardCardProps {
  board: Board
  cardCount: number
}

const colorClasses: Record<string, string> = {
  blue: 'border-l-blue-500',
  pink: 'border-l-pink-500',
  violet: 'border-l-violet-500',
  green: 'border-l-green-500',
  orange: 'border-l-orange-500',
  yellow: 'border-l-yellow-500',
}

export default function BoardCard({ board, cardCount }: BoardCardProps) {
  const navigate = useNavigate()
  const { deleteBoard, updateBoard } = useBoardStore()
  const [isEditing, setIsEditing] = useState(false)
  const [newName, setNewName] = useState(board.name)

  const handleDelete = async (e: React.MouseEvent) => {
    e.stopPropagation()
    try {
      await deleteBoardApi(board.id)
      deleteBoard(board.id)
      toast.success('Board deleted!')
    } catch (error) {
      toast.error('Failed to delete board')
    }
  }

  const handleRename = async (e: React.MouseEvent | React.FormEvent) => {
    e.stopPropagation()
    if (!newName.trim()) return
    try {
      await updateBoardApi(board.id, { name: newName.trim() })
      updateBoard(board.id, { name: newName.trim() })
      toast.success('Board renamed!')
      setIsEditing(false)
    } catch (error) {
      toast.error('Failed to rename board')
    }
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') handleRename(e)
    if (e.key === 'Escape') {
      setIsEditing(false)
      setNewName(board.name)
    }
  }

  return (
    <div
      onClick={() => !isEditing && navigate(`/board/${board.id}`)}
      className={`group relative cursor-pointer rounded-xl border border-slate-200 bg-white p-4 shadow-lg transition-all duration-300 hover:shadow-xl hover:border-blue-200 hover:scale-[1.02] ${colorClasses[board.color] || 'border-l-slate-500'} border-l-4`}
    >
      <div className="flex items-start justify-between">
        <div className="flex-1 mr-2">
          {isEditing ? (
            <form onSubmit={handleRename} onClick={(e) => e.stopPropagation()} className="flex items-center gap-2">
              <input
                type="text"
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                onKeyDown={handleKeyDown}
                className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-sm font-bold text-slate-900 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                autoFocus
              />
              <button
                type="submit"
                className="rounded-lg p-1 text-blue-500 hover:bg-blue-50 transition-colors"
              >
                <Check className="h-4 w-4" />
              </button>
            </form>
          ) : (
            <>
              <h3 className="font-bold text-lg text-slate-900">{board.name}</h3>
              <p className="mt-1 text-sm text-slate-600">{cardCount} cards</p>
            </>
          )}
        </div>
        <div className="flex gap-1">
          {!isEditing && (
            <button
              onClick={(e) => {
                e.stopPropagation()
                setIsEditing(true)
              }}
              className="rounded-lg p-1.5 text-slate-500 opacity-0 transition-all duration-200 hover:bg-blue-50 hover:text-blue-500 group-hover:opacity-100 hover:scale-110"
            >
              <Edit2 className="h-4 w-4" />
            </button>
          )}
          <button
            onClick={handleDelete}
            className="rounded-lg p-1.5 text-slate-500 opacity-0 transition-all duration-200 hover:bg-red-50 hover:text-red-500 group-hover:opacity-100 hover:scale-110"
          >
            <Trash2 className="h-4 w-4" />
          </button>
        </div>
      </div>
      {!isEditing && (
        <button
          onClick={(e) => {
            e.stopPropagation()
            navigate(`/board/${board.id}`)
          }}
          className="mt-4 w-full rounded-lg bg-blue-500 px-4 py-2 text-sm font-medium text-white transition-all duration-200 hover:bg-blue-600 hover:shadow-md hover:-translate-y-0.5"
        >
          Open
        </button>
      )}
    </div>
  )
}
