
import {
  MessageSquare,
  FileText,
  BookOpen,
  Clock,
  ArrowRight
} from 'lucide-react'

function Dashboard() {
  return (
    <div className="dashboard">

      {/* Welcome Section */}
      <section className="welcome-card">
        <div>
          <span className="welcome-label">MEDICAL AI WORKSPACE</span>
          <h1>Welcome to MediRAG</h1>
          <p>
            Your intelligent medical assistant.
            Ask questions and explore trusted medical information.
          </p>

          <button className="primary-btn">
            Start Conversation
            <ArrowRight size={18} />
          </button>
        </div>

        <div className="welcome-icon">
          <BookOpen size={75} />
        </div>
      </section>

      {/* Statistics */}
      <section className="stats-grid">

        <div className="stat-card">
          <MessageSquare size={24} />
          <h2>0</h2>
          <p>Total Conversations</p>
        </div>

        <div className="stat-card">
          <FileText size={24} />
          <h2>0</h2>
          <p>Uploaded Documents</p>
        </div>

        <div className="stat-card">
          <BookOpen size={24} />
          <h2>0</h2>
          <p>Knowledge Sources</p>
        </div>

        <div className="stat-card">
          <Clock size={24} />
          <h2>0</h2>
          <p>Recent Activities</p>
        </div>

      </section>

      {/* Quick Actions */}
      <section className="quick-section">
        <h2>Quick Actions</h2>
        <p>Choose what you want to do next.</p>

        <div className="quick-grid">

          <div className="quick-card">
            <MessageSquare size={28} />
            <h3>Ask AI Assistant</h3>
            <p>Get answers from your medical knowledge base.</p>
          </div>

          <div className="quick-card">
            <FileText size={28} />
            <h3>Upload Documents</h3>
            <p>Add medical PDF documents to your knowledge base.</p>
          </div>

        </div>
      </section>

    </div>
  )
}

export default Dashboard
