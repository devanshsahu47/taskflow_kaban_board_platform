import { LayoutGrid, LogOut } from 'lucide-react'
import { useBoardStore } from '../store/useBoardStore'
import { useNavigate, useLocation } from 'react-router-dom'

export default function Sidebar() {
  const { boards, sidebarOpen, setSidebarOpen, logout } = useBoardStore()
  const navigate = useNavigate()
  const location = useLocation()

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  const colorClasses: Record<string, string> = {
    blue: 'bg-blue-500',
    pink: 'bg-pink-500',
    violet: 'bg-violet-500',
    green: 'bg-green-500',
    orange: 'bg-orange-500',
    yellow: 'bg-yellow-500',
  }

  return (
    <>
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}
      <aside
        className={`fixed left-0 top-0 z-50 h-full w-64 transform border-r border-slate-200 bg-white px-4 py-6 transition-all duration-300 ${
          sidebarOpen ? 'translate-x-0 shadow-2xl' : '-translate-x-full'
        } lg:${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}
      >
        <div className="flex items-center gap-3 mb-8">
          <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-blue-500 to-pink-500 flex items-center justify-center transition-transform duration-300 hover:scale-110">
            <span className="text-white font-bold text-lg">TF</span>
          </div>
          <span className="font-bold text-xl text-slate-900">TaskFlow</span>
        </div>

        <nav className="space-y-6">
          <div>
            <h3 className="mb-2 text-xs font-semibold uppercase tracking-wider text-slate-500">Menu</h3>
            <button
              onClick={() => {
                navigate('/dashboard')
                setSidebarOpen(false)
              }}
              className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all duration-200 hover:scale-105 ${
                location.pathname === '/dashboard'
                  ? 'bg-slate-100 text-slate-900 shadow-md'
                  : 'text-slate-600 hover:bg-slate-100/50'
              }`}
            >
              <LayoutGrid className="h-5 w-5" />
              Dashboard
            </button>
          </div>

          <div>
            <h3 className="mb-2 text-xs font-semibold uppercase tracking-wider text-slate-500">Boards</h3>
            <div className="space-y-1">
              {boards.map((board) => (
                <button
                  key={board.id}
                  onClick={() => {
                    navigate(`/board/${board.id}`)
                    setSidebarOpen(false)
                  }}
                  className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all duration-200 hover:scale-105 ${
                    location.pathname === `/board/${board.id}`
                      ? 'bg-slate-100 text-slate-900 shadow-md'
                      : 'text-slate-600 hover:bg-slate-100/50'
                  }`}
                >
                  <div className={`h-3 w-3 rounded-full ${colorClasses[board.color] || 'bg-slate-500'}`} />
                  <span className="truncate">{board.name}</span>
                </button>
              ))}
            </div>
          </div>
        </nav>

        <div className="absolute bottom-6 left-4 right-4">
          <button
            onClick={handleLogout}
            className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-slate-600 hover:bg-slate-100 hover:text-red-500 transition-all duration-200 hover:scale-105"
          >
            <LogOut className="h-5 w-5" />
            Logout
          </button>
        </div>
      </aside>
    </>
  )
}
