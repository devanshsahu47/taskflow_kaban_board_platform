import { useEffect, useState } from 'react'
import { Plus, LayoutGrid } from 'lucide-react'
import { useBoardStore } from '../store/useBoardStore'
import { getBoards, getBoardCardCount } from '../services/api'
import Header from '../components/Header'
import Sidebar from '../components/Sidebar'
import BoardCard from '../components/BoardCard'
import CreateBoardModal from '../components/CreateBoardModal'
import { toast } from 'sonner'

export default function DashboardPage() {
  const { boards, setBoards, isLoading, setIsLoading, sidebarOpen } = useBoardStore()
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false)
  const [cardCounts, setCardCounts] = useState<Record<string, number>>({})

  useEffect(() => {
    const loadBoards = async () => {
      setIsLoading(true)
      try {
        const data = await getBoards()
        setBoards(data)
        
        // Load card counts for all boards
        const counts: Record<string, number> = {}
        for (const board of data) {
          counts[board.id] = await getBoardCardCount(board.id)
        }
        setCardCounts(counts)
      } catch (error) {
        toast.error('Failed to load boards')
      } finally {
        setIsLoading(false)
      }
    }
    loadBoards()
  }, [setBoards, setIsLoading])

  return (
    <div className="min-h-screen bg-slate-50">
      <Sidebar />
      <div className={`transition-all duration-300 ${sidebarOpen ? 'lg:ml-64' : ''}`}>
        <Header />
        <main className="p-6">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-3xl font-bold text-slate-900">My Boards</h1>
              <p className="mt-1 text-slate-600">Manage and organize your tasks</p>
            </div>
            <button
              onClick={() => setIsCreateModalOpen(true)}
              className="flex items-center gap-2 rounded-lg bg-blue-500 px-4 py-2.5 text-sm font-semibold text-white transition-all duration-200 hover:bg-blue-600 hover:shadow-lg hover:-translate-y-0.5"
            >
              <Plus className="h-4 w-4" />
              New Board
            </button>
          </div>
          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3].map((i) => (
                <div key={i} className="rounded-xl border border-slate-200 bg-white p-4 animate-pulse">
                  <div className="h-6 w-3/4 bg-slate-200 rounded mb-2"></div>
                  <div className="h-4 w-1/2 bg-slate-200 rounded mb-6"></div>
                  <div className="h-10 w-full bg-slate-200 rounded"></div>
                </div>
              ))}
            </div>
          ) : boards.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-20 text-center">
              <div className="mb-6 h-24 w-24 rounded-full bg-white flex items-center justify-center shadow-md transition-transform duration-300 hover:scale-110">
                <LayoutGrid className="h-12 w-12 text-slate-400" />
              </div>
              <h2 className="text-2xl font-bold text-slate-900 mb-2">No boards yet</h2>
              <p className="text-slate-600 mb-8 max-w-md">Create your first board to get started with organizing your tasks</p>
              <button
                onClick={() => setIsCreateModalOpen(true)}
                className="flex items-center gap-2 rounded-lg bg-blue-500 px-6 py-3 text-sm font-semibold text-white transition-all duration-200 hover:bg-blue-600 hover:shadow-lg hover:-translate-y-0.5"
              >
                <Plus className="h-4 w-4" />
                Create Board
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {boards.map((board) => (
                <BoardCard 
                  key={board.id} 
                  board={board} 
                  cardCount={cardCounts[board.id] || 0}
                />
              ))}
            </div>
          )}
        </main>
      </div>
      <CreateBoardModal isOpen={isCreateModalOpen} onClose={() => setIsCreateModalOpen(false)} />
    </div>
  )
}
