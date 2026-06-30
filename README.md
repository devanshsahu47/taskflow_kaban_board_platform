# TaskFlow - Modern Kanban Board

<p align="center">
  <a href="https://github.com/your-username/TaskFlow-KanbanBoard" title="Go to GitHub repo">
    <img src="https://img.shields.io/badge/GitHub-100000?style=for-the-badge&logo=github&logoColor=white" alt="GitHub" />
  </a>
  <a href="https://github.com/your-username/TaskFlow-KanbanBoard/stargazers" title="Go to GitHub stargazers">
    <img src="https://img.shields.io/github/stars/your-username/TaskFlow-KanbanBoard?style=for-the-badge" alt="GitHub Repo stars" />
  </a>
  <a href="https://github.com/your-username/TaskFlow-KanbanBoard/forks" title="Go to forks">
    <img src="https://img.shields.io/github/forks/your-username/TaskFlow-KanbanBoard?style=for-the-badge" alt="GitHub forks" />
  </a>
  <a href="https://github.com/your-username/TaskFlow-KanbanBoard/LICENSE" title="Go to license">
    <img src="https://img.shields.io/github/license/your-username/TaskFlow-KanbanBoard?style=for-the-badge" alt="GitHub License" />
  </a>
  <a href="https://github.com/your-username/TaskFlow-KanbanBoard/graphs/contributors" title="Go to contributors">
    <img src="https://img.shields.io/github/contributors/your-username/TaskFlow-KanbanBoard?style=for-the-badge" alt="GitHub contributors" />
  </a>
</p>

A modern, full-stack Kanban board application for task management with drag-and-drop functionality, dark/light mode, and more!

## ✨ Features

- **Intuitive Drag & Drop**: Easily move cards between columns with smooth animations
- **Light Mode Only**: Clean, bright interface for comfortable viewing
- **Search & Filter**: Find tasks quickly with search, priority, label, and due date filters
- **Card Details**: Edit task details including description, priority, labels, due date, and assignee
- **Board Management**: Create, rename, and delete multiple boards
- **Board Card Counts**: See how many cards are on each board at a glance
- **Responsive Design**: Works beautifully on mobile, tablet, and desktop
- **Realistic Mock Data**: Explore features without setting up a backend
- **Smooth Animations**: Polished transitions and interactions
- **Sidebar Toggle**: Hide/show the sidebar for more workspace

## 📸 Screenshots

<!-- You can add screenshots here later -->

## 🛠️ Tech Stack

### Frontend
- **React 18** - UI library
- **TypeScript** - Type-safe development
- **Vite** - Lightning-fast build tool
- **Tailwind CSS** - Utility-first CSS framework
- **Zustand** - Lightweight state management
- **DnD Kit** - Drag and drop toolkit
- **Lucide React** - Beautiful, consistent icons
- **Sonner** - Toast notifications
- **React Router** - Client-side routing
- **Date-fns** - Modern date utility library

### Backend
- **Node.js** - JavaScript runtime
- **Express** - Web framework for Node.js
- **Firebase Admin SDK** - Backend integration with Firestore
- **JWT** - Stateless authentication
- **bcryptjs** - Password hashing

## 🚀 Getting Started

### Prerequisites

- Node.js (v18 or later)
- npm or yarn

### Frontend Setup

1. Clone the repository:
   ```bash
   git clone https://github.com/your-username/TaskFlow-KanbanBoard.git
   cd TaskFlow-KanbanBoard
   ```

2. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```

3. Install dependencies:
   ```bash
   npm install
   ```

4. (Optional) Create a `.env` file for backend integration:
   ```env
   VITE_API_BASE_URL=http://localhost:5000/api
   ```

5. Start the development server:
   ```bash
   npm run dev
   ```

### Backend Setup (Optional)

1. Navigate to the server directory:
   ```bash
   cd server
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a `.env` file with your Firebase credentials:
   ```env
   PORT=5000
   JWT_SECRET=your-super-secret-jwt-key-here
   FIREBASE_PROJECT_ID=your-project-id
   FIREBASE_CLIENT_EMAIL=your-client-email
   FIREBASE_PRIVATE_KEY=your-private-key
   ```

4. Start the server:
   ```bash
   npm run dev
   ```

## 📦 Usage

1. Start by registering an account (or use the mock login)
2. Create a new board
3. Add columns to organize your tasks
4. Drag cards between columns to track progress
5. Use filters to find specific tasks quickly
6. Rename boards by clicking the edit icon next to the board name
7. Toggle the sidebar using the hamburger menu icon

## 📂 Project Structure

```
TaskFlow-KanbanBoard/
├── frontend/
│   ├── src/
│   │   ├── components/       # UI Components
│   │   ├── pages/          # Page Components
│   │   ├── services/       # API Services
│   │   ├── store/         # Zustand Store
│   │   ├── App.tsx         # Main App Component
│   │   ├── index.css      # Global Styles
│   │   ├── main.tsx        # Entry Point
│   │   └── types.ts        # Type Definitions
│   └── ...
├── server/
│   ├── src/
│   │   ├── middleware/    # Express Middleware
│   │   ├── routes/       # API Routes
│   │   ├── services/     # Firebase Service
│   │   ├── app.js         # Express App
│   │   └── server.js        # Server Entry
│   └── ...
└── README.md
```

## 📄 License

Distributed under the MIT License. See `LICENSE` for more information.

## 🤝 Contributing

Contributions are what make the open-source community such an amazing place to learn, inspire, and create. Any contributions you make are greatly appreciated.
1. Fork the Project
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the Branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request
