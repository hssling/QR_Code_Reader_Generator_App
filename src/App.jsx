import { useState, useEffect } from 'react'
import QRGenerator from './components/QRGenerator'
import QRScanner from './components/QRScanner'
import History from './components/History'

function App() {
  const [activeTab, setActiveTab] = useState('generator')
  const [history, setHistory] = useState([])

  // Load history from localStorage on mount
  useEffect(() => {
    const savedHistory = localStorage.getItem('qrmaster_history')
    if (savedHistory) {
      setHistory(JSON.parse(savedHistory))
    }
  }, [])

  // Save history to localStorage when it changes
  useEffect(() => {
    localStorage.setItem('qrmaster_history', JSON.stringify(history))
  }, [history])

  // Listen for history add events from QRGenerator
  useEffect(() => {
    const handleAddToHistory = (event) => {
      const newItem = event.detail
      const itemWithTimestamp = {
        ...newItem,
        id: Date.now(),
        timestamp: new Date().toISOString()
      }
      setHistory(prev => [itemWithTimestamp, ...prev.slice(0, 49)]) // Keep last 50 items
    }

    window.addEventListener('addToHistory', handleAddToHistory)
    return () => window.removeEventListener('addToHistory', handleAddToHistory)
  }, [])

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <header className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">QRMaster</h1>
          <p className="text-gray-600">QR Code Generator & Scanner</p>
        </header>

        <div className="flex justify-center mb-6">
          <div className="bg-white rounded-lg p-1 shadow-sm border">
            <button
              onClick={() => setActiveTab('generator')}
              className={`px-6 py-2 rounded-md font-medium transition-colors ${
                activeTab === 'generator'
                  ? 'bg-blue-500 text-white shadow'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Generator
            </button>
            <button
              onClick={() => setActiveTab('scanner')}
              className={`px-6 py-2 rounded-md font-medium transition-colors ${
                activeTab === 'scanner'
                  ? 'bg-blue-500 text-white shadow'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Scanner
            </button>
            <button
              onClick={() => setActiveTab('history')}
              className={`px-6 py-2 rounded-md font-medium transition-colors ${
                activeTab === 'history'
                  ? 'bg-blue-500 text-white shadow'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              History
            </button>
          </div>
        </div>

        <div className="max-w-4xl mx-auto">
          {activeTab === 'generator' && <QRGenerator />}
          {activeTab === 'scanner' && <QRScanner />}
          {activeTab === 'history' && <History history={history} setHistory={setHistory} />}
        </div>
      </div>
    </div>
  )
}

export default App
