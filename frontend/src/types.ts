export type Priority = 'high' | 'medium' | 'low'

export interface Label {
  id: string
  name: string
  color: string
}

export interface Assignee {
  name: string
  initials: string
  color: string
}

export interface Card {
  id: string
  columnId: string
  title: string
  description: string
  priority: Priority
  labels: Label[]
  dueDate?: string
  assignee?: Assignee
  order: number
  createdAt: string
  updatedAt: string
}

export interface Column {
  id: string
  boardId: string
  title: string
  order: number
  createdAt: string
}

export interface Board {
  id: string
  ownerId?: string
  name: string
  color: string
  createdAt: string
  updatedAt: string
}

export interface User {
  id: string
  email: string
  fullName: string
}
