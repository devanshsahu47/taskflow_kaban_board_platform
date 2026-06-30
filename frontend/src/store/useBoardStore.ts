import { create } from 'zustand'
import { Board, Column, Card, Priority, Label, Assignee } from '../types'

interface BoardStore {
  isAuthenticated: boolean
  boards: Board[]
  activeBoard: Board | null
  columns: Column[]
  cards: Card[]
  isLoading: boolean
  searchQuery: string
  priorityFilters: Priority[]
  labelFilters: string[]
  dueDateFilter: 'all' | 'overdue' | 'today' | 'week' | 'none'
  sidebarOpen: boolean
  setIsAuthenticated: (authenticated: boolean) => void
  logout: () => void
  setBoards: (boards: Board[]) => void
  addBoard: (board: Board) => void
  deleteBoard: (boardId: string) => void
  updateBoard: (boardId: string, data: Partial<Board>) => void
  setActiveBoard: (board: Board | null, columns: Column[], cards: Card[]) => void
  addColumn: (column: Column) => void
  deleteColumn: (columnId: string) => void
  updateColumn: (columnId: string, data: Partial<Column>) => void
  addCard: (card: Card) => void
  updateCard: (cardId: string, data: Partial<Card>) => void
  deleteCard: (cardId: string) => void
  moveCard: (cardId: string, targetColumnId: string, targetIndex: number) => void
  setIsLoading: (isLoading: boolean) => void
  setSearchQuery: (query: string) => void
  setPriorityFilters: (filters: Priority[]) => void
  setLabelFilters: (filters: string[]) => void
  setDueDateFilter: (filter: 'all' | 'overdue' | 'today' | 'week' | 'none') => void
  setSidebarOpen: (open: boolean) => void
  getFilteredCards: (columnId: string) => Card[]
}

export const useBoardStore = create<BoardStore>((set, get) => ({
  isAuthenticated: !!localStorage.getItem('tf_token'),
  boards: [],
  activeBoard: null,
  columns: [],
  cards: [],
  isLoading: false,
  searchQuery: '',
  priorityFilters: [],
  labelFilters: [],
  dueDateFilter: 'all',
  sidebarOpen: false,

  setIsAuthenticated: (authenticated) => set({ isAuthenticated: authenticated }),
  logout: () => {
    localStorage.removeItem('tf_token')
    set({ isAuthenticated: false, boards: [], activeBoard: null, columns: [], cards: [] })
  },
  setBoards: (boards) => set({ boards }),
  addBoard: (board) => set((state) => ({ boards: [...state.boards, board] })),
  deleteBoard: (boardId) => set((state) => ({ boards: state.boards.filter((b) => b.id !== boardId) })),
  updateBoard: (boardId, data) => set((state) => ({
    boards: state.boards.map((b) => b.id === boardId ? { ...b, ...data, updatedAt: new Date().toISOString() } : b),
    activeBoard: state.activeBoard?.id === boardId ? { ...state.activeBoard, ...data, updatedAt: new Date().toISOString() } : state.activeBoard,
  })),
  setActiveBoard: (board, columns, cards) => set({ activeBoard: board, columns, cards }),
  addColumn: (column) => set((state) => ({ columns: [...state.columns, column] })),
  deleteColumn: (columnId) => set((state) => ({
    columns: state.columns.filter((c) => c.id !== columnId),
    cards: state.cards.filter((c) => c.columnId !== columnId),
  })),
  updateColumn: (columnId, data) => set((state) => ({
    columns: state.columns.map((c) => c.id === columnId ? { ...c, ...data } : c),
  })),
  addCard: (card) => set((state) => ({ cards: [...state.cards, card] })),
  updateCard: (cardId, data) => set((state) => ({
    cards: state.cards.map((c) => c.id === cardId ? { ...c, ...data, updatedAt: new Date().toISOString() } : c),
  })),
  deleteCard: (cardId) => set((state) => ({ cards: state.cards.filter((c) => c.id !== cardId) })),
  moveCard: (cardId, targetColumnId, targetIndex) => set((state) => {
    const card = state.cards.find((c) => c.id === cardId)
    if (!card) return state
    const newCards = state.cards.filter((c) => c.id !== cardId)
    const targetColumnCards = newCards.filter((c) => c.columnId === targetColumnId)
    const updatedCard = { ...card, columnId: targetColumnId, order: targetIndex }
    const reorderedCards = [
      ...targetColumnCards.slice(0, targetIndex),
      updatedCard,
      ...targetColumnCards.slice(targetIndex),
    ].map((c, idx) => ({ ...c, order: idx }))
    const otherCards = newCards.filter((c) => c.columnId !== targetColumnId)
    return { cards: [...otherCards, ...reorderedCards] }
  }),
  setIsLoading: (isLoading) => set({ isLoading }),
  setSearchQuery: (query) => set({ searchQuery: query }),
  setPriorityFilters: (filters) => set({ priorityFilters: filters }),
  setLabelFilters: (filters) => set({ labelFilters: filters }),
  setDueDateFilter: (filter) => set({ dueDateFilter: filter }),
  setSidebarOpen: (open) => set({ sidebarOpen: open }),

  getFilteredCards: (columnId: string) => {
    const state = get()
    let filtered = state.cards.filter((c) => c.columnId === columnId)

    if (state.searchQuery) {
      const query = state.searchQuery.toLowerCase()
      filtered = filtered.filter((c) =>
        c.title.toLowerCase().includes(query) ||
        c.description.toLowerCase().includes(query)
      )
    }

    if (state.priorityFilters.length > 0) {
      filtered = filtered.filter((c) => state.priorityFilters.includes(c.priority))
    }

    if (state.labelFilters.length > 0) {
      filtered = filtered.filter((c) =>
        c.labels.some((l) => state.labelFilters.includes(l.id))
      )
    }

    if (state.dueDateFilter !== 'all') {
      const now = new Date()
      const today = new Date(now.getFullYear(), now.getMonth(), now.getDate())
      const weekLater = new Date(today.getTime() + 7 * 86400000)

      filtered = filtered.filter((c) => {
        if (!c.dueDate) return state.dueDateFilter === 'none'
        const dueDate = new Date(c.dueDate)
        const dueDateOnly = new Date(dueDate.getFullYear(), dueDate.getMonth(), dueDate.getDate())

        switch (state.dueDateFilter) {
          case 'overdue':
            return dueDateOnly < today
          case 'today':
            return dueDateOnly.getTime() === today.getTime()
          case 'week':
            return dueDateOnly >= today && dueDateOnly <= weekLater
          case 'none':
            return false
          default:
            return true
        }
      })
    }

    return filtered.sort((a, b) => a.order - b.order)
  },
}))
