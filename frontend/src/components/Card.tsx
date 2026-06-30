import { GripVertical, Calendar } from 'lucide-react'
import { Card as CardType } from '../types'
import { useSortable } from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import { format } from 'date-fns'
import { useState } from 'react'
import CardModal from './CardModal'

const priorityColors: Record<string, string> = {
  high: 'bg-red-500',
  medium: 'bg-yellow-500',
  low: 'bg-slate-500',
}

const labelBgClasses: Record<string, string> = {
  blue: 'bg-blue-100 text-blue-700',
  pink: 'bg-pink-100 text-pink-700',
  green: 'bg-green-100 text-green-700',
  orange: 'bg-orange-100 text-orange-700',
  violet: 'bg-violet-100 text-violet-700',
}

interface CardProps {
  card: CardType
}

export default function Card({ card }: CardProps) {
  const [isModalOpen, setIsModalOpen] = useState(false)
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({
    id: card.id,
  })

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.3 : 1,
    zIndex: isDragging ? 999 : 'auto',
  }

  const now = new Date()
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate())
  let dueDateColor = 'text-slate-500'
  if (card.dueDate) {
    const dueDate = new Date(card.dueDate)
    const dueDateOnly = new Date(dueDate.getFullYear(), dueDate.getMonth(), dueDate.getDate())
    if (dueDateOnly < today) {
      dueDateColor = 'text-red-400'
    } else if (dueDateOnly.getTime() === today.getTime()) {
      dueDateColor = 'text-yellow-400'
    }
  }

  return (
    <>
      <div
        ref={setNodeRef}
        style={style}
        onClick={() => setIsModalOpen(true)}
        className="group relative rounded-xl border border-slate-200 bg-white p-4 shadow-lg transition-all duration-200 hover:border-blue-200 cursor-pointer hover:shadow-xl hover:-translate-y-0.5"
      >
        <div className="absolute left-2 top-2 opacity-0 group-hover:opacity-100 transition-opacity">
          <div {...attributes} {...listeners} className="cursor-grab active:cursor-grabbing text-slate-500">
            <GripVertical className="h-4 w-4" />
          </div>
        </div>
        <div className="flex items-start justify-between mb-3">
          <div className="flex items-center gap-2">
            <div className={`h-2 w-2 rounded-full ${priorityColors[card.priority]}`} />
            <span className={`text-xs font-medium ${priorityColors[card.priority].replace('bg-', 'text-')}`}>
              {card.priority.charAt(0).toUpperCase() + card.priority.slice(1)}
            </span>
          </div>
          {card.assignee && (
            <div
              className={`h-7 w-7 rounded-full flex items-center justify-center text-white font-semibold text-xs ${card.assignee.color}`}
            >
              {card.assignee.initials}
            </div>
          )}
        </div>
        <h4 className="mb-2 font-semibold text-slate-900">{card.title}</h4>
        {card.description && (
          <p className="mb-3 text-sm text-slate-600 line-clamp-2">{card.description}</p>
        )}
        <div className="flex flex-wrap items-center gap-2">
          {card.labels.map((label) => (
            <span
              key={label.id}
              className={`px-2 py-0.5 rounded-full text-xs font-medium ${labelBgClasses[label.color]}`}
            >
              {label.name}
            </span>
          ))}
        </div>
        {card.dueDate && (
          <div className="mt-3 flex items-center gap-1.5 text-xs">
            <Calendar className={`h-3.5 w-3.5 ${dueDateColor}`} />
            <span className={dueDateColor}>{format(new Date(card.dueDate), 'MMM d')}</span>
          </div>
        )}
      </div>
      <CardModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        card={card}
      />
    </>
  )
}
