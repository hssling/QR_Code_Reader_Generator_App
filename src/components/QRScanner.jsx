import { useState } from 'react'

function QRScanner() {
  const [scanResult, setScanResult] = useState('')
  const [isScanning, setIsScanning] = useState(false)
  const [demoText, setDemoText] = useState('')

  const startScan = () => {
    setIsScanning(true)
    setScanResult('')

    // Simulate scanning with a demo input (install html5-qrcode for real camera scanning)
    setTimeout(() => {
      if (demoText.trim()) {
        setScanResult(demoText)
        setIsScanning(false)
      } else {
        setScanResult('https://example.com/demo-qr-content')
        setIsScanning(false)
      }
    }, 2000)
  }

  const stopScan = () => {
    setIsScanning(false)
  }

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(scanResult)
      alert('Copied to clipboard!')
    } catch (err) {
      alert('Failed to copy')
    }
  }

  const openUrl = () => {
    if (scanResult.startsWith('http')) {
      window.open(scanResult, '_blank')
    }
  }

  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      <div className="text-center">
        <h2 className="text-2xl font-bold mb-4">Scan QR Code</h2>
        <p className="text-gray-600 mb-6">
          Use your camera to scan QR codes. Make sure to allow camera access when prompted.
        </p>

        {/* Scanner Area */}
        <div className="mb-6">
          {!isScanning ? (
            <div className="flex flex-col items-center">
              <div className="w-full max-w-md h-64 bg-gray-100 rounded-lg flex items-center justify-center mb-4">
                <div className="text-center">
                  <div className="text-6xl mb-2">📱</div>
                  <p className="text-gray-500">Camera preview will appear here</p>
                </div>
              </div>
              <button
                onClick={startScan}
                className="px-6 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
              >
                Start Scanning
              </button>
            </div>
          ) : (
            <div>
              <div className="w-full max-w-md mx-auto mb-4 h-64 bg-gradient-to-br from-blue-100 to-blue-200 rounded-lg flex flex-col items-center justify-center border-2 border-blue-300">
                <div className="animate-spin text-4xl mb-2">🔄</div>
                <p className="text-blue-700 font-medium">Scanning for QR codes...</p>
                <p className="text-blue-600 text-sm">Camera integration requires html5-qrcode library</p>
              </div>
              <button
                onClick={stopScan}
                className="px-6 py-3 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors"
              >
                Stop Scanning
              </button>
            </div>
          )}
        </div>

        {/* Demo Input */}
        {!scanResult && (
          <div className="mb-6 max-w-md mx-auto">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Demo Test (enter sample QR content):
            </label>
            <input
              type="text"
              value={demoText}
              onChange={(e) => setDemoText(e.target.value)}
              placeholder="Enter test QR content or leave blank"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 mb-2"
            />
            <p className="text-xs text-gray-500">Demo mode - install html5-qrcode for real camera scanning</p>
          </div>
        )}

        {/* Results */}
        {scanResult && (
          <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-4">
            <h3 className="font-semibold text-green-900 mb-2">Scan Result:</h3>
            <p className="text-green-800 break-all font-mono text-sm bg-white p-2 rounded">
              {scanResult}
            </p>
            <div className="mt-3 flex gap-2 justify-center">
              <button
                onClick={copyToClipboard}
                className="px-4 py-2 bg-green-500 text-white rounded-md hover:bg-green-600 transition-colors text-sm"
              >
                📋 Copy to Clipboard
              </button>
              {scanResult.startsWith('http') && (
                <button
                  onClick={openUrl}
                  className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 transition-colors text-sm"
                >
                  🔗 Open URL
                </button>
              )}
            </div>
          </div>
        )}

        {/* Instructions */}
        <div className="text-left max-w-lg mx-auto text-gray-600">
          <h3 className="font-semibold mb-2">How to scan:</h3>
          <ul className="list-disc list-inside space-y-1 text-sm">
            <li>Click "Start Scanning" to activate your camera</li>
            <li>Allow camera permissions when prompted</li>
            <li>Point your camera at a QR code</li>
            <li>The camera will automatically detect and decode the QR code</li>
            <li>Results will be displayed below</li>
          </ul>
        </div>
      </div>
    </div>
  )
}

export default QRScanner
