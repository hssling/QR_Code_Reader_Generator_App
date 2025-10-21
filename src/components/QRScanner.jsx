import { useState, useRef, useEffect } from 'react'
import { Html5QrcodeScanner } from 'html5-qrcode'

function QRScanner() {
  const [scanResult, setScanResult] = useState('')
  const [isScanning, setIsScanning] = useState(false)
  const [demoText, setDemoText] = useState('')
  const [resultType, setResultType] = useState('')
  const scannerRef = useRef(null)

  useEffect(() => {
    return () => {
      // Cleanup scanner on unmount
      if (scannerRef.current) {
        scannerRef.current.clear().catch(error => {
          console.error("Failed to clear html5QrcodeScanner. ", error);
        });
      }
    }
  }, [])

  const startScan = () => {
    setIsScanning(true)
    setScanResult('')

    // Create scanner instance
    const scanner = new Html5QrcodeScanner(
      'qr-reader',
      {
        fps: 10,
        qrbox: { width: 250, height: 250 }
      },
      false
    )
    scannerRef.current = scanner

    scanner.render(onScanSuccess, onScanFailure)
  }

  const stopScan = () => {
    if (scannerRef.current) {
      scannerRef.current.clear().then(() => {
        setIsScanning(false)
      }).catch(error => {
        console.error("Failed to clear html5QrcodeScanner. ", error)
      })
    } else {
      setIsScanning(false)
    }
  }

  const onScanSuccess = (decodedText, decodedResult) => {
    setScanResult(decodedText)
    setResultType(detectResultType(decodedText))
    setIsScanning(false)
    if (scannerRef.current) {
      scannerRef.current.clear().catch(error => {
        console.error("Failed to clear html5QrcodeScanner. ", error)
      })
    }
  }

  const onScanFailure = (error) => {
    // Handle scan failure - usually just ignore and continue scanning
    console.warn(`Code scan error = ${error}`)
  }

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(scanResult)
      alert('Copied to clipboard!')
    } catch (err) {
      alert('Failed to copy')
    }
  }

  const detectResultType = (text) => {
    if (text.startsWith('http://') || text.startsWith('https://')) {
      return 'url'
    } else if (text.startsWith('mailto:')) {
      return 'email'
    } else if (text.startsWith('tel:') || /^\+?[\d\s\-\(\)]+$/.test(text)) {
      return 'phone'
    } else if (text.startsWith('WIFI:')) {
      return 'wifi'
    } else if (text.startsWith('BEGIN:VCARD')) {
      return 'vcard'
    } else if (text.includes('@') && text.includes('.')) {
      return 'email'
    } else {
      return 'text'
    }
  }

  const openUrl = () => {
    if (scanResult.startsWith('http')) {
      window.open(scanResult, '_blank')
    }
  }

  const openEmail = () => {
    const email = scanResult.startsWith('mailto:') ? scanResult.replace('mailto:', '') : scanResult
    window.open(`mailto:${email}`)
  }

  const callPhone = () => {
    const phone = scanResult.startsWith('tel:') ? scanResult.replace('tel:', '') : scanResult
    window.open(`tel:${phone}`)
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
              <div id="qr-reader" className="w-full max-w-md mx-auto mb-4"></div>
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
            <div className="flex justify-between items-center mb-2">
              <h3 className="font-semibold text-green-900">Scan Result:</h3>
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800 capitalize">
                {resultType}
              </span>
            </div>
            <p className="text-green-800 break-all font-mono text-sm bg-white p-2 rounded">
              {scanResult}
            </p>
            <div className="mt-3 flex gap-2 justify-center flex-wrap">
              <button
                onClick={copyToClipboard}
                className="px-3 py-2 bg-gray-500 text-white rounded-md hover:bg-gray-600 transition-colors text-sm"
              >
                📋 Copy
              </button>
              {resultType === 'url' && (
                <button
                  onClick={openUrl}
                  className="px-3 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 transition-colors text-sm"
                >
                  🌐 Open URL
                </button>
              )}
              {resultType === 'email' && (
                <button
                  onClick={openEmail}
                  className="px-3 py-2 bg-purple-500 text-white rounded-md hover:bg-purple-600 transition-colors text-sm"
                >
                  ✉️ Send Email
                </button>
              )}
              {resultType === 'phone' && (
                <button
                  onClick={callPhone}
                  className="px-3 py-2 bg-green-500 text-white rounded-md hover:bg-green-600 transition-colors text-sm"
                >
                  📞 Call
                </button>
              )}
              {resultType === 'wifi' && (
                <button
                  onClick={copyToClipboard}
                  className="px-3 py-2 bg-orange-500 text-white rounded-md hover:bg-orange-600 transition-colors text-sm"
                >
                  📶 Wi-Fi Config
                </button>
              )}
              {resultType === 'vcard' && (
                <button
                  onClick={copyToClipboard}
                  className="px-3 py-2 bg-indigo-500 text-white rounded-md hover:bg-indigo-600 transition-colors text-sm"
                >
                  👤 Contact Info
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
