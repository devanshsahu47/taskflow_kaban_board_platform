import { GripVertical, Plus, Trash2 } from 'lucide-react'
import { Column as ColumnType } from '../types'
import Card from './Card'
import { useSortable } from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import { useDroppable } from '@dnd-kit/core'
import { useBoardStore } from '../store/useBoardStore'
import { createCard as createCardApi, deleteColumn as deleteColumnApi } from '../services/api'
import { useState } from 'react'
import { toast } from 'sonner'

interface ColumnProps {
  column: ColumnType
}

export default function Column({ column }: ColumnProps) {
  const [isAddingCard, setIsAddingCard] = useState(false)
  const [newCardTitle, setNewCardTitle] = useState('')
  const { getFilteredCards, addCard, deleteColumn, activeBoard } = useBoardStore()
  const cards = getFilteredCards(column.id)

  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({
    id: column.id,
  })

  const { setNodeRef: setDroppableRef, isOver } = useDroppable({
    id: column.id,
  })

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.3 : 1,
  }

  const handleAddCard = async () => {
    if (!newCardTitle.trim() || !activeBoard) return
    try {
      const card = await createCardApi(column.id, activeBoard.id, newCardTitle.trim())
      addCard(card)
      toast.success('Card added!')
      setNewCardTitle('')
      setIsAddingCard(false)
    } catch (error) {
      toast.error('Failed to add card')
    }
  }

  const handleDeleteColumn = async () => {
    try {
      await deleteColumnApi(column.id)
      deleteColumn(column.id)
      toast.success('Column deleted!')
    } catch (error) {
      toast.error('Failed to delete column')
    }
  }

  return (
    <div
      ref={(node) => {
        setNodeRef(node)
        setDroppableRef(node)
      }}
      style={style}
      className={`flex min-w-[280px] w-[280px] flex-col rounded-xl p-4 transition-all duration-200 ${
        isOver ? 'bg-blue-500/20' : 'bg-white border border-slate-200'
      }`}
    >
      <div className="mb-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div {...attributes} {...listeners} className="cursor-grab active:cursor-grabbing text-slate-500">
            <GripVertical className="h-4 w-4" />
          </div>
          <h3 className="font-bold text-slate-900">{column.title}</h3>
          <span className="rounded-full bg-slate-200 px-2 py-0.5 text-xs font-medium text-slate-600">
            {cards.length}
          </span>
        </div>
        <button
          onClick={handleDeleteColumn}
          className="rounded-lg p-1.5 text-slate-500 hover:bg-red-500/10 hover:text-red-500 transition-all duration-200 hover:scale-110"
        >
          <Trash2 className="h-4 w-4" />
        </button>
      </div>

      <div className="flex-1 space-y-3 overflow-y-auto max-h-[calc(100vh-280px)]">
        {cards.map((card) => (
          <Card key={card.id} card={card} />
        ))}
        {cards.length === 0 && (
          <div className="flex flex-col items-center justify-center rounded-xl border-2 border-dashed border-slate-300 p-6 text-center">
            <Plus className="mb-2 h-6 w-6 text-slate-400" />
            <p className="text-sm text-slate-600">No cards yet. Click below to add one.</p>
          </div>
        )}
      </div>

      {isAddingCard ? (
        <div className="mt-4 space-y-2">
          <input
            type="text"
            value={newCardTitle}
            onChange={(e) => setNewCardTitle(e.target.value)}
            placeholder="Enter card title..."
            onKeyDown={(e) => {
              if (e.key === 'Enter') handleAddCard()
              if (e.key === 'Escape') {
                setIsAddingCard(false)
                setNewCardTitle('')
              }
            }}
            className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 placeholder-slate-500 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 transition-colors"
            autoFocus
          />
          <div className="flex gap-2">
            <button
              onClick={handleAddCard}
              className="flex-1 rounded-lg bg-blue-500 px-3 py-2 text-sm font-medium text-white transition-all duration-200 hover:bg-blue-600 hover:shadow-md"
            >
              Add
            </button>
            <button
              onClick={() => {
                setIsAddingCard(false)
                setNewCardTitle('')
              }}
              className="flex-1 rounded-lg border border-slate-200 px-3 py-2 text-sm font-medium text-slate-600 hover:bg-slate-100 transition-colors"
            >
              Cancel
            </button>
          </div>
        </div>
      ) : (
        <button
          onClick={() => setIsAddingCard(true)}
          className="mt-4 flex w-full items-center justify-center gap-2 rounded-lg border border-dashed border-slate-300 px-4 py-2.5 text-sm font-medium text-slate-600 hover:border-blue-500 hover:bg-blue-50 transition-all duration-200 hover:scale-105"
        >
          <Plus className="h-4 w-4" />
          Add Card
        </button>
      )}
    </div>
  )
}
