import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import LoginPage from './pages/LoginPage'
import RegisterPage from './pages/RegisterPage'
import DashboardPage from './pages/DashboardPage'
import BoardPage from './pages/BoardPage'
import { useBoardStore } from './store/useBoardStore'
import { getBoards } from './services/api'
import { toast } from 'sonner'

function App() {
  const { isAuthenticated, setIsAuthenticated, setBoards, setIsLoading } = useBoardStore()

  const loadBoards = async () => {
    if (isAuthenticated) {
      setIsLoading(true)
      try {
        const boards = await getBoards()
        setBoards(boards)
      } catch (error) {
        toast.error('Failed to load data')
        localStorage.removeItem('tf_token')
        setIsAuthenticated(false)
      } finally {
        setIsLoading(false)
      }
    }
  }

  const handleLogin = async () => {
    setIsAuthenticated(true)
    await loadBoards()
  }

  const handleRegister = async () => {
    setIsAuthenticated(true)
    await loadBoards()
  }

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={!isAuthenticated ? <LoginPage onLogin={handleLogin} /> : <Navigate to="/dashboard" />} />
        <Route path="/register" element={!isAuthenticated ? <RegisterPage onRegister={handleRegister} /> : <Navigate to="/dashboard" />} />
        <Route path="/dashboard" element={isAuthenticated ? <DashboardPage /> : <Navigate to="/login" />} />
        <Route path="/board/:boardId" element={isAuthenticated ? <BoardPage /> : <Navigate to="/login" />} />
        <Route path="/" element={<Navigate to={isAuthenticated ? "/dashboard" : "/login"} />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
