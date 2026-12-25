
import { useState } from 'react'

import {
  Send,
  Paperclip,
  ShieldCheck
} from 'lucide-react'

function Chat({
  chats,
  setChats,
  activeChatId,
  setActiveChatId
}) {
  const [message, setMessage] = useState('')

  const activeChat = chats.find(
    chat => chat.id === activeChatId
  )

  function sendMessage(e) {
    e.preventDefault()

    if (!message.trim()) return

    const newMessage = {
      role: 'user',
      text: message.trim()
    }

    if (!activeChat) {
      const newChat = {
        id: Date.now(),
        title: message.trim().slice(0, 35),
        description: message.trim(),
        date: 'Today',
        archived: false,
        pinned: false,
        messages: [newMessage]
      }

      setChats(prev => [...prev, newChat])
      setActiveChatId(newChat.id)

    } else {
      setChats(prev =>
        prev.map(chat =>
          chat.id === activeChatId
            ? {
                ...chat,
                title: chat.messages.length === 0
                  ? message.trim().slice(0, 35)
                  : chat.title,
                description: chat.messages.length === 0
                  ? message.trim()
                  : chat.description,
                messages: [
                  ...(chat.messages || []),
                  newMessage
                ]
              }
            : chat
        )
      )
    }

    setMessage('')
  }

  return (
    <div className="chat-page">

      {/* Empty Chat Area */}
      <div className="chat-body">
      </div>

      {/* Chat Input */}
      <div className="chat-input-area">

        <form
          className="chat-input-box"
          onSubmit={sendMessage}
        >
          <button type="button" title="Attach file">
            <Paperclip size={19} />
          </button>

          <input
            type="text"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Ask your medical question..."
          />

          <button
            type="submit"
            className="send-btn"
            disabled={!message.trim()}
          >
            <Send size={18} />
          </button>
        </form>

        <div className="medical-disclaimer">

          <div className="disclaimer-heading">
            <ShieldCheck size={17} />
            <strong>
              तपाईंको स्वास्थ्य, हाम्रो प्राथमिकता
            </strong>
          </div>

          <p>
            विश्वसनीय स्वास्थ्य जानकारी प्राप्त गर्नुहोस् र
            आफ्नो स्वास्थ्यबारे सही निर्णय लिनुहोस्।
          </p>

          <span>
            गम्भीर वा अचानक स्वास्थ्य समस्या देखिएमा
            तुरुन्तै नजिकको अस्पताल जानुहोस्।
          </span>

        </div>

      </div>

    </div>
  )
}

export default Chat



