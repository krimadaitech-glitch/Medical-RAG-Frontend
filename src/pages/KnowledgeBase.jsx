
import {
  Upload,
  FileText,
  Search,
  Trash2
} from 'lucide-react'

function KnowledgeBase() {
  return (
    <div className="knowledge-page">

      <div className="knowledge-header">
        <div>
          <h2>Knowledge Base</h2>
          <p>Manage your medical documents and knowledge sources.</p>
        </div>

        <button className="upload-btn">
          <Upload size={18} />
          Upload Document
        </button>
      </div>

      <div className="upload-area">
        <Upload size={35} />
        <h3>Upload Medical Documents</h3>
        <p>Drag and drop your PDF files here</p>
        <span>Supported format: PDF</span>
      </div>

      <div className="documents-section">
        <h3>Uploaded Documents</h3>

        <div className="document-card">
          <FileText size={25} />
          <div>
            <strong>Sample Medical Document.pdf</strong>
            <p>PDF Document · Sample file</p>
          </div>
          <button>
            <Trash2 size={18} />
          </button>
        </div>
      </div>

    </div>
  )
}

export default KnowledgeBase
