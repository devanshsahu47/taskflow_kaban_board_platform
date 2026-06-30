import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { ArrowLeft, Plus, Edit2, Check } from 'lucide-react'
import { useBoardStore } from '../store/useBoardStore'
import { getBoard, createColumn as createColumnApi, moveCard as moveCardApi, updateBoard as updateBoardApi } from '../services/api'
import Header from '../components/Header'
import Sidebar from '../components/Sidebar'
import Column from '../components/Column'
import CreateColumnModal from '../components/CreateColumnModal'
import FilterBar from '../components/FilterBar'
import { toast } from 'sonner'
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  DragOverlay,
} from '@dnd-kit/core'
import {
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
  horizontalListSortingStrategy,
} from '@dnd-kit/sortable'
import Card from '../components/Card'

export default function BoardPage() {
  const { boardId } = useParams<{ boardId: string }>()
  const navigate = useNavigate()
  const {
    activeBoard,
    columns,
    cards,
    setActiveBoard,
    addColumn,
    moveCard,
    isLoading,
    setIsLoading,
    updateBoard,
    sidebarOpen,
  } = useBoardStore()
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false)
  const [activeId, setActiveId] = useState<string | null>(null)
  const [isEditingName, setIsEditingName] = useState(false)
  const [newBoardName, setNewBoardName] = useState('')

  useEffect(() => {
    if (activeBoard) {
      setNewBoardName(activeBoard.name)
    }
  }, [activeBoard])

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  )

  useEffect(() => {
    const loadBoard = async () => {
      if (!boardId) return
      setIsLoading(true)
      try {
        const data = await getBoard(boardId)
        setActiveBoard(data.board, data.columns, data.cards)
        setNewBoardName(data.board.name)
      } catch (error) {
        toast.error('Failed to load board')
        navigate('/dashboard')
      } finally {
        setIsLoading(false)
      }
    }
    loadBoard()
  }, [boardId, setActiveBoard, setIsLoading, navigate])

  const handleDragEnd = async (event: any) => {
    const { active, over } = event

    if (!over) return

    if (active.id !== over.id) {
      const activeCard = cards.find((c) => c.id === active.id)
      if (!activeCard) return

      let targetColumnId = activeCard.columnId
      let targetIndex = 0

      const overColumn = columns.find((c) => c.id === over.id)
      if (overColumn) {
        targetColumnId = overColumn.id
        const columnCards = cards.filter((c) => c.columnId === targetColumnId)
        targetIndex = columnCards.length
      } else {
        const overCard = cards.find((c) => c.id === over.id)
        if (overCard) {
          targetColumnId = overCard.columnId
          const columnCards = cards.filter((c) => c.columnId === targetColumnId)
          targetIndex = columnCards.findIndex((c) => c.id === over.id)
        }
      }

      moveCard(active.id, targetColumnId, targetIndex)
      try {
        await moveCardApi(active.id, targetColumnId, targetIndex)
        toast.success('Card moved!')
      } catch (error) {
        toast.error('Failed to move card')
      }
    }
  }

  const handleRename = async () => {
    if (!newBoardName.trim() || !activeBoard) return
    try {
      await updateBoardApi(activeBoard.id, { name: newBoardName.trim() })
      updateBoard(activeBoard.id, { name: newBoardName.trim() })
      toast.success('Board renamed!')
      setIsEditingName(false)
    } catch (error) {
      toast.error('Failed to rename board')
    }
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') handleRename()
    if (e.key === 'Escape') {
      setIsEditingName(false)
      if (activeBoard) setNewBoardName(activeBoard.name)
    }
  }

  const sortedColumns = [...columns].sort((a, b) => a.order - b.order)

  if (isLoading) {
    return (
      <div className="min-h-screen bg-slate-50">
        <Sidebar />
        <div className={`transition-all duration-300 ${sidebarOpen ? 'lg:ml-64' : ''}`}>
          <Header />
          <main className="p-6">
            <div className="flex items-center gap-4 mb-8">
              <div className="h-8 w-32 bg-white rounded animate-pulse"></div>
              <div className="h-6 w-48 bg-white rounded animate-pulse"></div>
            </div>
            <div className="flex gap-4 overflow-x-auto">
              {[1, 2, 3].map((i) => (
                <div key={i} className="flex min-w-[280px] w-[280px] flex-col rounded-xl bg-white p-4 border border-slate-200">
                  <div className="h-6 w-2/3 bg-slate-200 rounded mb-6"></div>
                  <div className="space-y-3">
                    {[1, 2].map((j) => (
                      <div key={j} className="rounded-xl border border-slate-200 bg-white p-4">
                        <div className="h-5 w-3/4 bg-slate-200 rounded mb-2"></div>
                        <div className="h-4 w-full bg-slate-200 rounded mb-3"></div>
                        <div className="flex gap-2">
                          <div className="h-5 w-16 bg-slate-200 rounded-full"></div>
                          <div className="h-5 w-12 bg-slate-200 rounded-full"></div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </main>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <Sidebar />
      <div className={`transition-all duration-300 ${sidebarOpen ? 'lg:ml-64' : ''}`}>
        <Header />
        <main className="p-6">
          <div className="flex items-center gap-4 mb-6">
            <button
              onClick={() => navigate('/dashboard')}
              className="flex items-center gap-2 rounded-lg px-3 py-2 text-slate-600 hover:bg-white transition-all duration-200 hover:scale-105"
            >
              <ArrowLeft className="h-4 w-4" />
              Back
            </button>
            {isEditingName ? (
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  value={newBoardName}
                  onChange={(e) => setNewBoardName(e.target.value)}
                  onKeyDown={handleKeyDown}
                  className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xl font-bold text-slate-900 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                  autoFocus
                />
                <button
                  onClick={handleRename}
                  className="rounded-lg p-2 text-blue-500 hover:bg-blue-50 transition-colors"
                >
                  <Check className="h-5 w-5" />
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <h1 className="text-2xl font-bold text-slate-900">{activeBoard?.name}</h1>
                <button
                  onClick={() => setIsEditingName(true)}
                  className="rounded-lg p-2 text-slate-500 hover:bg-white hover:text-blue-500 transition-all duration-200 hover:scale-105"
                >
                  <Edit2 className="h-4 w-4" />
                </button>
              </div>
            )}
            <button
              onClick={() => setIsCreateModalOpen(true)}
              className="flex items-center gap-2 rounded-lg bg-blue-500 px-4 py-2 text-sm font-semibold text-white transition-all duration-200 hover:bg-blue-600 hover:shadow-md hover:-translate-y-0.5"
            >
              <Plus className="h-4 w-4" />
              Add Column
            </button>
          </div>
          <FilterBar />
          <DndContext
            sensors={sensors}
            collisionDetection={closestCenter}
            onDragStart={({ active }) => setActiveId(active.id)}
            onDragEnd={handleDragEnd}
          >
            <SortableContext items={sortedColumns.map((c) => c.id)} strategy={horizontalListSortingStrategy}>
              <div className="flex gap-4 overflow-x-auto pb-4">
                {sortedColumns.map((column) => (
                  <SortableContext
                    key={column.id}
                    items={cards.filter((c) => c.columnId === column.id).map((c) => c.id)}
                    strategy={verticalListSortingStrategy}
                  >
                    <Column column={column} />
                  </SortableContext>
                ))}
              </div>
            </SortableContext>
            <DragOverlay>
              {activeId ? (
                <div className="opacity-80 scale-105">
                  {(() => {
                    const card = cards.find((c) => c.id === activeId)
                    return card ? <Card card={card} /> : null
                  })()}
                </div>
              ) : null}
            </DragOverlay>
          </DndContext>
        </main>
      </div>
      <CreateColumnModal isOpen={isCreateModalOpen} onClose={() => setIsCreateModalOpen(false)} />
    </div>
  )
}
