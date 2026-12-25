

import { useState, useEffect } from 'react'
import {
  BrowserRouter,
  Routes,
  Route,
  useNavigate
} from 'react-router-dom'

import Sidebar from './components/Sidebar'
import Navbar from './components/Navbar'

import Dashboard from './pages/Dashboard'
import Chat from './pages/Chat'
import KnowledgeBase from './pages/KnowledgeBase'
import ChatHistory from './pages/ChatHistory'
import Settings from './pages/Settings'
import Pinned from './pages/Pinned'

import './App.css'


function AppContent() {

  const navigate = useNavigate()

  // Load conversations from localStorage
  const [chats, setChats] = useState(() => {
    try {
      return JSON.parse(
        localStorage.getItem('medirag-chats')
      ) || []
    } catch {
      return []
    }
  })

  // Active conversation
  const [activeChatId, setActiveChatId] = useState(null)


  // Save conversations to localStorage
  useEffect(() => {
    localStorage.setItem(
      'medirag-chats',
      JSON.stringify(chats)
    )
  }, [chats])


  // Create New Chat
  function createNewChat() {

    const newChat = {
      id: Date.now(),
      title: 'New conversation',
      description: '',
      date: 'Today',
      archived: false,
      pinned: false,
      messages: []
    }

    setChats(prev => [...prev, newChat])

    setActiveChatId(newChat.id)

    navigate('/chat')
  }


  return (
    <div className="app-container">

      {/* Sidebar */}

      <Sidebar
        chats={chats}
        setChats={setChats}
        activeChatId={activeChatId}
        setActiveChatId={setActiveChatId}
        createNewChat={createNewChat}
      />


      {/* Main Content */}

      <main className="main-content">

        <Navbar />

        <Routes>

          <Route
            path="/"
            element={<Dashboard />}
          />


          <Route
            path="/chat"
            element={
              <Chat
                chats={chats}
                setChats={setChats}
                activeChatId={activeChatId}
                setActiveChatId={setActiveChatId}
                createNewChat={createNewChat}
              />
            }
          />


          <Route
            path="/knowledge"
            element={<KnowledgeBase />}
          />


          <Route
            path="/history"
            element={
              <ChatHistory
                chats={chats}
                setChats={setChats}
              />
            }
          />


          <Route
            path="/settings"
            element={<Settings />}
          />


          <Route
            path="/pinned"
            element={
              <Pinned
                chats={chats}
                setChats={setChats}
              />
            }
          />

        </Routes>

      </main>

    </div>
  )
}


// Main App

function App() {

  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  )

}

export default App
