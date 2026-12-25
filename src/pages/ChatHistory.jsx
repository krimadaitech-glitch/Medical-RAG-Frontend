
import { useState, useEffect } from 'react'

import {
  MessageSquare,
  Search,
  Clock,
  Archive,
  RotateCcw,
  Pin
} from 'lucide-react'

function ChatHistory() {

  const [chats, setChats] = useState(() => {
    const savedChats = localStorage.getItem('medirag-chats')

    return savedChats ? JSON.parse(savedChats) : [
      {
        id: 1,
        title: 'What is hypertension?',
        description: 'Medical information about high blood pressure.',
        date: 'Today',
        archived: false,
        pinned: false
      },
      {
        id: 2,
        title: 'Symptoms of diabetes',
        description: 'Information about common diabetes symptoms.',
        date: 'Yesterday',
        archived: false,
        pinned: false
      }
    ]
  })

  const [showArchived, setShowArchived] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')

  // Save conversations to localStorage
  useEffect(() => {
    localStorage.setItem('medirag-chats', JSON.stringify(chats))
  }, [chats])

  // Archive conversation
  function archiveChat(id) {
    setChats(prevChats =>
      prevChats.map(chat =>
        chat.id === id
          ? { ...chat, archived: true }
          : chat
      )
    )
  }

  // Restore conversation
  function restoreChat(id) {
    setChats(prevChats =>
      prevChats.map(chat =>
        chat.id === id
          ? { ...chat, archived: false }
          : chat
      )
    )
  }

  // Pin / Unpin conversation
  function togglePin(id) {
    setChats(prevChats =>
      prevChats.map(chat =>
        chat.id === id
          ? { ...chat, pinned: !chat.pinned }
          : chat
      )
    )
  }

  // Search and filter conversations
  const filteredChats = chats.filter(chat => {

    const matchesArchive = chat.archived === showArchived

    const matchesSearch =
      chat.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      chat.description.toLowerCase().includes(searchTerm.toLowerCase())

    return matchesArchive && matchesSearch
  })

  return (
    <div className="history-page">

      {/* Header */}
      <div className="history-header">
        <div>
          <h2>Chat History</h2>
          <p>View and manage your conversations.</p>
        </div>
      </div>

      {/* Search */}
      <div className="history-search">
        <Search size={19} />

        <input
          type="text"
          placeholder="Search conversations..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      {/* Tabs */}
      <div className="history-tabs">

        <button
          className={!showArchived ? 'history-tab active' : 'history-tab'}
          onClick={() => setShowArchived(false)}
        >
          <MessageSquare size={17} />
          All Chats
        </button>

        <button
          className={showArchived ? 'history-tab active' : 'history-tab'}
          onClick={() => setShowArchived(true)}
        >
          <Archive size={17} />
          Archived
        </button>

      </div>

      {/* Conversation Count */}
      <div className="history-count">
        {filteredChats.length} conversations
      </div>

      {/* Conversation List */}
      <div className="history-list">

        {filteredChats.length === 0 ? (

          <div className="empty-history">
            <MessageSquare size={35} />

            <h3>
              {searchTerm
                ? 'No matching conversations'
                : 'No conversations found'}
            </h3>

            <p>
              {searchTerm
                ? 'Try searching with a different keyword.'
                : 'Your conversations will appear here.'}
            </p>
          </div>

        ) : (

          filteredChats.map(chat => (

            <div className="history-card" key={chat.id}>

              {/* Conversation Icon */}
              <div className="history-icon">
                <MessageSquare size={22} />
              </div>

              {/* Conversation Details */}
              <div className="history-info">

                <h3>{chat.title}</h3>

                <p>{chat.description}</p>

                <span>
                  <Clock size={13} />
                  {chat.date}
                </span>

              </div>

              {/* Pin / Unpin */}
              <button
                className={`pin-action ${chat.pinned ? 'pinned' : ''}`}
                onClick={() => togglePin(chat.id)}
                title={chat.pinned ? 'Unpin conversation' : 'Pin conversation'}
                aria-label={chat.pinned ? 'Unpin conversation' : 'Pin conversation'}
              >
                <Pin size={17} />
                {chat.pinned ? 'Unpin' : 'Pin'}
              </button>

              {/* Archive / Restore */}
              {chat.archived ? (

                <button
                  className="archive-action"
                  onClick={() => restoreChat(chat.id)}
                  title="Restore conversation"
                >
                  <RotateCcw size={18} />
                  Restore
                </button>

              ) : (

                <button
                  className="archive-action"
                  onClick={() => archiveChat(chat.id)}
                  title="Archive conversation"
                >
                  <Archive size={18} />
                  Archive
                </button>

              )}

            </div>

          ))

        )}

      </div>

    </div>
  )
}

export default ChatHistory

