import { Pin, MessageSquare } from 'lucide-react'

function Pinned() {
  return (
    <div className="history-page">

      <div className="history-header">
        <div>
          <h2>Pinned Conversations</h2>
          <p>Your important medical conversations in one place.</p>
        </div>
      </div>

      <div className="empty-history">
        <Pin size={35} />
        <h3>No pinned conversations yet</h3>
        <p>Pin important conversations to access them quickly.</p>
      </div>

    </div>
  )
}

export default Pinned