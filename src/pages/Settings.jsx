
import {
  User,
  Bell,
  ShieldCheck,
  Brain,
  Save,
  Languages
} from 'lucide-react'

function Settings() {
  return (
    <div className="settings-page">

      <div className="settings-header">
        <h2>Settings</h2>
        <p>Manage your account and application preferences.</p>
      </div>

      {/* Profile Information */}
      <div className="settings-card">
        <div className="settings-title">
          <User size={22} />
          <h3>Profile Information</h3>
        </div>

        <label>Full Name</label>
        <input type="text" placeholder="Enter your name" />

        <label>Email Address</label>
        <input type="email" placeholder="Enter your email" />
      </div>

      {/* Language Preferences */}
      <div className="settings-card">
        <div className="settings-title">
          <Languages size={22} />
          <h3>Language Preferences</h3>
        </div>

        <p>Select your preferred language for AI responses.</p>

        <label>Response Language</label>

        <select defaultValue="English">
          <option value="English">English</option>
          <option value="Nepali">Nepali</option>
          <option value="Hindi">Hindi</option>
        </select>
      </div>

      {/* Notifications */}
      <div className="settings-card">
        <div className="settings-title">
          <Bell size={22} />
          <h3>Notifications</h3>
        </div>

        <p>Receive application notifications and updates.</p>

        <label>
          <input type="checkbox" defaultChecked />
          Enable notifications
        </label>
      </div>

      {/* AI Preferences */}
      <div className="settings-card">
        <div className="settings-title">
          <Brain size={22} />
          <h3>AI Assistant Preferences</h3>
        </div>

        <p>Medical AI response and knowledge base preferences.</p>

        <label>
          <input type="checkbox" defaultChecked />
          Show source citations in responses
        </label>
      </div>

      {/* Privacy */}
      <div className="settings-card">
        <div className="settings-title">
          <ShieldCheck size={22} />
          <h3>Privacy & Security</h3>
        </div>

        <p>Your medical information should be handled securely.</p>
      </div>

      <button className="save-btn">
        <Save size={17} />
        Save Changes
      </button>

    </div>
  )
}

export default Settings

