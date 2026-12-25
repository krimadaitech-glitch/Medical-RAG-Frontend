
import {
  Activity,
  LayoutDashboard,
  MessageSquare,
  FolderOpen,
  History,
  Settings,
  HelpCircle,
  Pin,
  Plus,
  Trash2
} from 'lucide-react'

import { NavLink, useNavigate } from 'react-router-dom'

function Sidebar({
  chats,
  setChats,
  activeChatId,
  setActiveChatId,
  createNewChat
}) {
  const navigate = useNavigate()

  const recentChats = chats.filter(chat => !chat.archived)

  function openConversation(chat) {
    setActiveChatId(chat.id)
    navigate('/chat')
  }

  function deleteConversation(e, id) {
    e.stopPropagation()

    const confirmed = window.confirm(
      'Are you sure you want to delete this conversation?'
    )

    if (!confirmed) return

    setChats(prev => prev.filter(chat => chat.id !== id))

    if (activeChatId === id) {
      setActiveChatId(null)
      navigate('/chat')
    }
  }

  return (
    <aside className="sidebar">

      {/* Logo */}
      <div className="logo">
        <Activity size={28} />
        <h2>MediRAG</h2>
      </div>

      {/* New Chat */}
      <button
        className="sidebar-new-chat"
        onClick={createNewChat}
      >
        <Plus size={18} />
        <span>New Chat</span>
      </button>

      {/* Workspace */}
      <p className="menu-title">WORKSPACE</p>

      <nav>

        <NavLink to="/" end className={({ isActive }) =>
          isActive ? 'menu-item active' : 'menu-item'
        }>
          <LayoutDashboard size={20} />
          <span>Dashboard</span>
        </NavLink>

        <NavLink to="/chat" className={({ isActive }) =>
          isActive ? 'menu-item active' : 'menu-item'
        }>
          <MessageSquare size={20} />
          <span>AI Assistant</span>
        </NavLink>

        <NavLink to="/knowledge" className={({ isActive }) =>
          isActive ? 'menu-item active' : 'menu-item'
        }>
          <FolderOpen size={20} />
          <span>Knowledge Base</span>
        </NavLink>

        <NavLink to="/history" className={({ isActive }) =>
          isActive ? 'menu-item active' : 'menu-item'
        }>
          <History size={20} />
          <span>Chat History</span>
        </NavLink>

        <NavLink to="/pinned" className={({ isActive }) =>
          isActive ? 'menu-item active' : 'menu-item'
        }>
          <Pin size={20} />
          <span>Pinned</span>
        </NavLink>

      </nav>

      {/* Recent Conversations */}
      <div className="sidebar-conversations">

        <p className="menu-title">
          RECENT CONVERSATIONS
        </p>

        {recentChats.length === 0 ? (

          <p className="no-conversations">
            No conversations yet
          </p>

        ) : (

          recentChats.map(chat => (

            <div
              className={`conversation-item ${
                activeChatId === chat.id ? 'selected' : ''
              }`}
              key={chat.id}
            >

              {/* Open Conversation */}
              <button
                className="conversation-open"
                onClick={() => openConversation(chat)}
                title={chat.title}
              >
                <MessageSquare size={16} />
                <span>{chat.title}</span>
              </button>

              {/* Delete Conversation */}
              <button
                className="conversation-delete"
                onClick={(e) => deleteConversation(e, chat.id)}
                title="Delete conversation"
                aria-label="Delete conversation"
              >
                <Trash2 size={15} />
              </button>

            </div>

          ))

        )}

      </div>

      {/* Bottom Menu */}
      <div className="sidebar-bottom">

        <NavLink to="/settings" className={({ isActive }) =>
          isActive ? 'menu-item active' : 'menu-item'
        }>
          <Settings size={20} />
          <span>Settings</span>
        </NavLink>

        <div className="menu-item">
          <HelpCircle size={20} />
          <span>Help & Support</span>
        </div>

      </div>

    </aside>
  )
}

export default Sidebar



