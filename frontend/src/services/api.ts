import axios from 'axios'
import { Board, Column, Card, User } from '../types'

const api = axios.create({
  baseURL: 'http://localhost:5000/api',
  headers: {
    'Content-Type': 'application/json',
  },
})

api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('tf_token')
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => Promise.reject(error)
)

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('tf_token')
      window.location.href = '/login'
    }
    return Promise.reject(error)
  }
)

export async function login(email: string, password: string): Promise<{ token: string; user: User }> {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        token: 'mock-jwt-token',
        user: { id: '1', email, fullName: 'Alex Johnson' },
      })
    }, 500)
  })
}

export async function register(email: string, password: string, fullName: string): Promise<{ token: string; user: User }> {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        token: 'mock-jwt-token',
        user: { id: '1', email, fullName },
      })
    }, 500)
  })
}

export async function getBoards(): Promise<Board[]> {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve([
        { id: '1', name: 'Q3 Marketing Campaign', color: 'blue', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
        { id: '2', name: 'E-commerce Platform Redesign', color: 'pink', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
        { id: '3', name: 'Team Onboarding', color: 'green', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
      ])
    }, 500)
  })
}

export async function createBoard(name: string, color: string): Promise<Board> {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ id: Date.now().toString(), name, color, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() })
    }, 500)
  })
}

export async function deleteBoard(boardId: string): Promise<void> {
  return new Promise((resolve) => {
    setTimeout(resolve, 500)
  })
}

export async function updateBoard(boardId: string, data: Partial<Board>): Promise<Board> {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ id: boardId, ...data } as Board)
    }, 500)
  })
}

export async function getBoardCardCount(boardId: string): Promise<number> {
  return new Promise((resolve) => {
    setTimeout(() => {
      let count = 0
      if (boardId === '1') count = 9
      else if (boardId === '2') count = 7
      else if (boardId === '3') count = 7
      resolve(count)
    }, 200)
  })
}

export async function getBoard(boardId: string): Promise<{ board: Board; columns: Column[]; cards: Card[] }> {
  return new Promise((resolve) => {
    setTimeout(() => {
      const columns: Column[] = [
        { id: 'c1', boardId, title: 'To Do', order: 0, createdAt: new Date().toISOString() },
        { id: 'c2', boardId, title: 'In Progress', order: 1, createdAt: new Date().toISOString() },
        { id: 'c3', boardId, title: 'Review', order: 2, createdAt: new Date().toISOString() },
        { id: 'c4', boardId, title: 'Done', order: 3, createdAt: new Date().toISOString() },
      ]
      let cards: Card[] = []
      let board: Board

      if (boardId === '1') {
        // Q3 Marketing Campaign
        board = { id: boardId, name: 'Q3 Marketing Campaign', color: 'blue', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() }
        cards = [
          {
            id: 'card1', columnId: 'c1', title: 'Finalize social media calendar', description: 'Plan content for Instagram, Twitter, and LinkedIn for the next month', priority: 'high',
            labels: [{ id: 'l1', name: 'Content', color: 'blue' }], dueDate: new Date(Date.now() + 86400000 * 2).toISOString(),
            order: 0, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString(),
          },
          {
            id: 'card2', columnId: 'c1', title: 'Design new banner ads', description: 'Create 3 different banner designs for the campaign', priority: 'medium',
            labels: [{ id: 'l2', name: 'Design', color: 'pink' }], dueDate: new Date(Date.now() + 86400000 * 5).toISOString(),
            order: 1, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString(),
          },
          {
            id: 'card3', columnId: 'c1', title: 'Research competitor campaigns', description: 'Analyze recent marketing campaigns from our competitors', priority: 'low',
            labels: [{ id: 'l3', name: 'Research', color: 'green' }], dueDate: new Date(Date.now() + 86400000 * 7).toISOString(),
            order: 2, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString(),
          },
          {
            id: 'card4', columnId: 'c2', title: 'Draft email sequence', description: 'Write the 5-part email sequence for the campaign launch', priority: 'high',
            labels: [{ id: 'l1', name: 'Content', color: 'blue' }, { id: 'l4', name: 'Email', color: 'orange' }], dueDate: new Date(Date.now() + 86400000 * 1).toISOString(),
            order: 0, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString(),
          },
          {
            id: 'card5', columnId: 'c2', title: 'Set up analytics tracking', description: 'Configure Google Analytics and UTM parameters for all campaign links', priority: 'high',
            labels: [{ id: 'l5', name: 'Tech', color: 'violet' }], dueDate: new Date(Date.now() - 86400000 * 1).toISOString(),
            order: 1, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString(),
          },
          {
            id: 'card6', columnId: 'c3', title: 'Review campaign budget', description: 'Verify all expenses are within the allocated budget', priority: 'medium',
            labels: [{ id: 'l3', name: 'Research', color: 'green' }], dueDate: new Date(Date.now() + 86400000 * 3).toISOString(),
            order: 0, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString(),
          },
          {
            id: 'card7', columnId: 'c3', title: 'Get approval for designs', description: 'Share banner designs with the team for feedback', priority: 'medium',
            labels: [{ id: 'l2', name: 'Design', color: 'pink' }], dueDate: new Date(Date.now() + 86400000 * 4).toISOString(),
            order: 1, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString(),
          },
          {
            id: 'card8', columnId: 'c4', title: 'Define campaign goals', description: 'Set clear KPIs and objectives for the Q3 campaign', priority: 'low',
            labels: [{ id: 'l3', name: 'Research', color: 'green' }], dueDate: new Date(Date.now() - 86400000 * 5).toISOString(),
            order: 0, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString(),
          },
          {
            id: 'card9', columnId: 'c4', title: 'Create campaign timeline', description: 'Map out all key dates and milestones', priority: 'low',
            labels: [{ id: 'l1', name: 'Content', color: 'blue' }], dueDate: new Date(Date.now() - 86400000 * 3).toISOString(),
            order: 1, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString(),
          },
        ]
      } else if (boardId === '2') {
        // E-commerce Platform Redesign
        board = { id: boardId, name: 'E-commerce Platform Redesign', color: 'pink', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() }
        cards = [
          {
            id: 'card10', columnId: 'c1', title: 'Design product detail page', description: 'Create new UI for product detail with review section', priority: 'high',
            labels: [{ id: 'l2', name: 'Design', color: 'pink' }], dueDate: new Date(Date.now() + 86400000 * 6).toISOString(),
            order: 0, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString(),
          },
          {
            id: 'card11', columnId: 'c1', title: 'Optimize checkout flow', description: 'Reduce checkout abandonment by simplifying steps', priority: 'high',
            labels: [{ id: 'l5', name: 'Tech', color: 'violet' }], dueDate: new Date(Date.now() + 86400000 * 4).toISOString(),
            order: 1, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString(),
          },
          {
            id: 'card12', columnId: 'c1', title: 'Update product photography', description: 'Refresh product images with new lifestyle shots', priority: 'medium',
            labels: [{ id: 'l1', name: 'Content', color: 'blue' }], dueDate: new Date(Date.now() + 86400000 * 10).toISOString(),
            order: 2, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString(),
          },
          {
            id: 'card13', columnId: 'c2', title: 'Implement new search algorithm', description: 'Add elasticsearch for better product search results', priority: 'high',
            labels: [{ id: 'l5', name: 'Tech', color: 'violet' }], dueDate: new Date(Date.now() + 86400000 * 3).toISOString(),
            order: 0, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString(),
          },
          {
            id: 'card14', columnId: 'c2', title: 'Add wishlist feature', description: 'Allow users to save products for later purchase', priority: 'medium',
            labels: [{ id: 'l5', name: 'Tech', color: 'violet' }], dueDate: new Date(Date.now() + 86400000 * 8).toISOString(),
            order: 1, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString(),
          },
          {
            id: 'card15', columnId: 'c3', title: 'Review new homepage layout', description: 'Test the redesigned homepage for UX issues', priority: 'medium',
            labels: [{ id: 'l2', name: 'Design', color: 'pink' }, { id: 'l4', name: 'Testing', color: 'orange' }], dueDate: new Date(Date.now() + 86400000 * 2).toISOString(),
            order: 0, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString(),
          },
          {
            id: 'card16', columnId: 'c4', title: 'Setup CI/CD pipeline', description: 'Configure GitHub Actions for automated deployments', priority: 'high',
            labels: [{ id: 'l5', name: 'Tech', color: 'violet' }], dueDate: new Date(Date.now() - 86400000 * 4).toISOString(),
            order: 0, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString(),
          },
        ]
      } else {
        // Team Onboarding
        board = { id: boardId, name: 'Team Onboarding', color: 'green', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() }
        cards = [
          {
            id: 'card17', columnId: 'c1', title: 'Prepare welcome package', description: 'Create digital welcome kit for new hires', priority: 'high',
            labels: [{ id: 'l1', name: 'Content', color: 'blue' }], dueDate: new Date(Date.now() + 86400000 * 1).toISOString(),
            order: 0, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString(),
          },
          {
            id: 'card18', columnId: 'c1', title: 'Setup email accounts', description: 'Create Gmail and company email addresses', priority: 'high',
            labels: [{ id: 'l5', name: 'Tech', color: 'violet' }], dueDate: new Date(Date.now() + 86400000 * 0.5).toISOString(),
            order: 1, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString(),
          },
          {
            id: 'card19', columnId: 'c2', title: 'Conduct HR orientation', description: 'Go over company policies and benefits', priority: 'high',
            labels: [{ id: 'l3', name: 'HR', color: 'green' }], dueDate: new Date(Date.now() + 86400000 * 1).toISOString(),
            order: 0, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString(),
          },
          {
            id: 'card20', columnId: 'c2', title: 'Arrange team introductions', description: 'Schedule 1:1 calls with key team members', priority: 'medium',
            labels: [{ id: 'l3', name: 'HR', color: 'green' }], dueDate: new Date(Date.now() + 86400000 * 3).toISOString(),
            order: 1, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString(),
          },
          {
            id: 'card21', columnId: 'c3', title: 'Review security training', description: 'Verify completion of cybersecurity modules', priority: 'high',
            labels: [{ id: 'l4', name: 'Testing', color: 'orange' }], dueDate: new Date(Date.now() + 86400000 * 5).toISOString(),
            order: 0, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString(),
          },
          {
            id: 'card22', columnId: 'c4', title: 'Order laptop and peripherals', description: 'Get all necessary equipment for new hires', priority: 'high',
            labels: [{ id: 'l5', name: 'Tech', color: 'violet' }], dueDate: new Date(Date.now() - 86400000 * 2).toISOString(),
            order: 0, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString(),
          },
          {
            id: 'card23', columnId: 'c4', title: 'Update onboarding checklist', description: 'Refine the onboarding process based on feedback', priority: 'low',
            labels: [{ id: 'l1', name: 'Content', color: 'blue' }], dueDate: new Date(Date.now() + 86400000 * 14).toISOString(),
            order: 1, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString(),
          },
        ]
      }
      resolve({ board, columns, cards })
    }, 500)
  })
}

export async function createColumn(boardId: string, title: string): Promise<Column> {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ id: Date.now().toString(), boardId, title, order: 0, createdAt: new Date().toISOString() })
    }, 500)
  })
}

export async function deleteColumn(columnId: string): Promise<void> {
  return new Promise((resolve) => {
    setTimeout(resolve, 500)
  })
}

export async function createCard(columnId: string, boardId: string, title: string): Promise<Card> {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        id: Date.now().toString(), columnId, boardId, title, description: '', priority: 'low',
        labels: [], order: 0, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString(),
      })
    }, 500)
  })
}

export async function updateCard(cardId: string, data: Partial<Card>): Promise<Card> {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ ...data } as Card)
    }, 500)
  })
}

export async function deleteCard(cardId: string): Promise<void> {
  return new Promise((resolve) => {
    setTimeout(resolve, 500)
  })
}

export async function moveCard(cardId: string, targetColumnId: string, targetIndex: number): Promise<void> {
  return new Promise((resolve) => {
    setTimeout(resolve, 500)
  })
}
