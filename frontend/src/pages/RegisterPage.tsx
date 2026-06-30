import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { register } from '../services/api'
import { useBoardStore } from '../store/useBoardStore'
import { toast } from 'sonner'

interface RegisterPageProps {
  onRegister?: () => void
}

export default function RegisterPage({ onRegister }: RegisterPageProps) {
  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const navigate = useNavigate()
  const { theme, setTheme } = useBoardStore()

  // Initialize theme from localStorage
  useEffect(() => {
    const savedTheme = localStorage.getItem('tf_theme') as 'dark' | 'light' | null
    if (savedTheme) {
      setTheme(savedTheme)
    }
    const root = window.document.documentElement
    if (theme === 'dark') {
      root.classList.add('dark')
    } else {
      root.classList.remove('dark')
    }
  }, [theme, setTheme])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!fullName || !email || !password) {
      toast.error('Please fill in all fields')
      return
    }
    setIsLoading(true)
    try {
      const { token } = await register(email, password, fullName)
      localStorage.setItem('tf_token', token)
      if (onRegister) {
        await onRegister()
      }
      toast.success('Account created!')
      navigate('/dashboard')
    } catch (error) {
      toast.error('Registration failed')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center dark:bg-slate-950 bg-slate-50 p-4 transition-colors duration-300">
      <div className="w-full max-w-md rounded-2xl dark:border-slate-700 border-slate-200 dark:bg-slate-900/80 bg-white/90 backdrop-blur-md p-8 shadow-xl transition-all duration-300">
        <div className="mb-8 text-center">
          <div className="mx-auto mb-4 h-16 w-16 rounded-2xl bg-gradient-to-br from-blue-500 to-pink-500 flex items-center justify-center">
            <span className="text-white font-bold text-2xl">TF</span>
          </div>
          <h1 className="text-3xl font-bold dark:text-slate-100 text-slate-900">TaskFlow</h1>
          <p className="mt-2 dark:text-slate-400 text-slate-600">Create your account</p>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="mb-2 block text-sm font-medium dark:text-slate-400 text-slate-700">Full Name</label>
            <input
              type="text"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="John Doe"
              className="w-full rounded-lg dark:border-slate-700 border-slate-300 dark:bg-slate-800 bg-slate-50 px-4 py-3 text-sm dark:text-slate-100 text-slate-900 dark:placeholder-slate-400 placeholder-slate-500 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 transition-colors"
            />
          </div>
          <div>
            <label className="mb-2 block text-sm font-medium dark:text-slate-400 text-slate-700">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="w-full rounded-lg dark:border-slate-700 border-slate-300 dark:bg-slate-800 bg-slate-50 px-4 py-3 text-sm dark:text-slate-100 text-slate-900 dark:placeholder-slate-400 placeholder-slate-500 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 transition-colors"
            />
          </div>
          <div>
            <label className="mb-2 block text-sm font-medium dark:text-slate-400 text-slate-700">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full rounded-lg dark:border-slate-700 border-slate-300 dark:bg-slate-800 bg-slate-50 px-4 py-3 text-sm dark:text-slate-100 text-slate-900 dark:placeholder-slate-400 placeholder-slate-500 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 transition-colors"
            />
          </div>
          <button
            type="submit"
            disabled={isLoading}
            className="w-full rounded-lg bg-blue-500 px-4 py-3 text-sm font-semibold text-white transition-all duration-200 hover:bg-blue-600 hover:shadow-lg hover:-translate-y-0.5 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isLoading ? 'Creating account...' : 'Create Account'}
          </button>
        </form>
        <div className="mt-6 text-center text-sm dark:text-slate-400 text-slate-600">
          Already have an account?{' '}
          <Link to="/login" className="text-blue-500 hover:text-blue-600 font-medium transition-colors">
            Sign in
          </Link>
        </div>
      </div>
    </div>
  )
}
