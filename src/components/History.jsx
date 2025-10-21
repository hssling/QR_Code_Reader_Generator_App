import { useState, useRef } from 'react'
import QRCode from 'qrcode.react'

function History({ history, setHistory }) {
  const [searchTerm, setSearchTerm] = useState('')
  const qrCanvasRef = useRef(null)

  const deleteFromHistory = (id) => {
    setHistory(prev => prev.filter(item => item.id !== id))
  }

  const clearHistory = () => {
    setHistory([])
  }

  const copyToClipboard = async (content) => {
    try {
      await navigator.clipboard.writeText(content)
      alert('Copied to clipboard!')
    } catch (err) {
      alert('Failed to copy')
    }
  }

  const downloadQR = (content, format = 'png', itemId) => {
    try {
      // Find the canvas element
      const canvas = document.querySelector('.qr-canvas-' + itemId)
      if (canvas) {
        const link = document.createElement('a')
        link.download = `QR_${itemId}_${Date.now()}.${format}`
        link.href = canvas.toDataURL(`image/${format}`)
        link.click()
      } else {
        alert('Canvas not found')
      }
    } catch (error) {
      alert('Error downloading QR')
    }
  }

  const filteredHistory = history.filter(item =>
    item.content.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.type.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleString()
  }

  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">QR History</h2>
        {history.length > 0 && (
          <button
            onClick={clearHistory}
            className="px-4 py-2 bg-red-500 text-white rounded-md hover:bg-red-600 transition-colors"
          >
            Clear All
          </button>
        )}
      </div>

      {/* Search */}
      {history.length > 0 && (
        <div className="mb-4">
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search history..."
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      )}

      {/* History List */}
      {filteredHistory.length === 0 ? (
        <div className="text-center py-12">
          <div className="text-6xl mb-4">📋</div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">No QR codes yet</h3>
          <p className="text-gray-500">
            {searchTerm ? 'No results found for your search.' : 'Generated QR codes will appear here.'}
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredHistory.map((item) => (
            <div key={item.id} className="border border-gray-200 rounded-lg p-4">
              <div className="flex justify-between items-start mb-2">
                <div className="flex items-center space-x-2">
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                    {item.type}
                  </span>
                  <span className="text-sm text-gray-500">
                    {formatDate(item.timestamp)}
                  </span>
                </div>
                <button
                  onClick={() => deleteFromHistory(item.id)}
                  className="text-red-500 hover:text-red-700 transition-colors"
                  title="Delete"
                >
                  🗑️
                </button>
              </div>

              <div className="mb-3">
                <p className="text-gray-900 break-all font-mono text-sm bg-gray-50 p-2 rounded">
                  {item.content}
                </p>
              </div>

              <div className="flex gap-2 flex-wrap">
                <button
                  onClick={() => copyToClipboard(item.content)}
                  className="px-3 py-1 bg-gray-500 text-white rounded text-sm hover:bg-gray-600 transition-colors"
                >
                  📋 Copy
                </button>
                <button
                  onClick={() => downloadQR(item.content, 'png', item.id)}
                  className="px-3 py-1 bg-blue-500 text-white rounded text-sm hover:bg-blue-600 transition-colors"
                >
                  📥 PNG
                </button>
                <button
                  onClick={() => downloadQR(item.content, 'svg', item.id)}
                  className="px-3 py-1 bg-green-500 text-white rounded text-sm hover:bg-green-600 transition-colors"
                >
                  📥 SVG
                </button>
                {item.content.startsWith('http') && (
                  <button
                    onClick={() => window.open(item.content, '_blank')}
                    className="px-3 py-1 bg-purple-500 text-white rounded text-sm hover:bg-purple-600 transition-colors"
                  >
                    🔗 Open
                  </button>
                )}
              </div>

              {/* Hidden QR Code for downloading */}
              <div className="hidden">
                <QRCode
                  value={item.content}
                  size={256}
                  level="H"
                  includeMargin={true}
                  renderAs="canvas"
                  className={`qr-canvas-${item.id}`}
                />
              </div>
            </div>
          ))}
        </div>
      )}

      {history.length > filteredHistory.length && searchTerm && (
        <div className="mt-4 text-center text-sm text-gray-500">
          Showing {filteredHistory.length} of {history.length} items
        </div>
      )}
    </div>
  )
}

export default History
