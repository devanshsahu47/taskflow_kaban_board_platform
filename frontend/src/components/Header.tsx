import { Search, Menu } from 'lucide-react'
import { useBoardStore } from '../store/useBoardStore'

export default function Header() {
  const { searchQuery, setSearchQuery, sidebarOpen, setSidebarOpen } = useBoardStore()

  return (
    <header className="sticky top-0 z-40 flex items-center justify-between gap-4 border-b border-slate-200 bg-white/95 px-4 py-3 backdrop-blur transition-colors">
      <div className="flex items-center gap-3">
        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="p-2 rounded-lg hover:bg-slate-100 transition-all duration-200 hover:scale-105"
        >
          <Menu className="h-5 w-5 text-slate-600" />
        </button>
        <div className="flex items-center gap-2">
          <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-blue-500 to-pink-500 flex items-center justify-center transition-transform duration-300 hover:scale-110">
            <span className="text-white font-bold text-sm">TF</span>
          </div>
          <span className="font-bold text-lg text-slate-900 hidden sm:block">TaskFlow</span>
        </div>
      </div>

      <div className="flex-1 max-w-md relative hidden sm:block">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500" />
        <input
          type="text"
          placeholder="Search cards..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full rounded-lg border border-slate-200 bg-slate-50 py-2.5 pl-10 pr-4 text-sm text-slate-900 placeholder-slate-500 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 transition-all duration-200"
        />
      </div>

      <div className="flex items-center gap-2">
        <button
          onClick={() => setSearchQuery('')}
          className="p-2 rounded-lg hover:bg-slate-100 transition-all duration-200 hover:scale-105 sm:hidden"
        >
          <Search className="h-5 w-5 text-slate-600" />
        </button>
        <div className="h-8 w-8 rounded-full bg-gradient-to-br from-green-400 to-blue-500 flex items-center justify-center transition-transform duration-300 hover:scale-110">
          <span className="text-white font-semibold text-sm">U</span>
        </div>
      </div>
    </header>
  )
}
