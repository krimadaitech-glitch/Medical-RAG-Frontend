
import {
  Search,
  Bell,
  ChevronDown
} from 'lucide-react'

function Navbar() {
  return (
    <header className="navbar">

      <div className="search-box">
        <Search size={19} />
        <input
          type="text"
          placeholder="Search anything..."
        />
      </div>

      <div className="navbar-right">

        <button className="notification-btn">
          <Bell size={20} />
          <span className="notification-dot"></span>
        </button>

        <div className="user-profile">
          <div className="avatar">⚕️</div>

          <div className="user-info">
            <h4>MediRAG</h4>
            <p>Medical Assistant</p>
          </div>

          <ChevronDown size={17} />
        </div>

      </div>

    </header>
  )
}

export default Navbar

