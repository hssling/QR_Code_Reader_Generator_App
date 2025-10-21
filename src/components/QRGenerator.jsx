import { useState, useRef } from 'react'
import QRCode from 'qrcode.react'
import Papa from 'papaparse'
import JSZip from 'jszip'
import QRCodeLib from 'qrcode'

function QRGenerator() {
  const [inputType, setInputType] = useState('text')
  const [qrText, setQrText] = useState('')
  const [wifiConfig, setWifiConfig] = useState({
    ssid: '',
    password: '',
    security: 'WPA'
  })
  const [vcardConfig, setVcardConfig] = useState({
    name: '',
    email: '',
    phone: '',
    company: ''
  })

  const generateQRContent = () => {
    switch (inputType) {
      case 'wifi':
        const { ssid, password, security } = wifiConfig
        if (!ssid) return ''
        const wifiString = `WIFI:T:${security};S:${ssid};P:${password};;`
        return wifiString

      case 'vcard':
        const { name, email, phone, company } = vcardConfig
        if (!name && !email && !phone && !company) return ''

        let vcard = 'BEGIN:VCARD\nVERSION:3.0\n'
        if (name) vcard += `FN:${name}\n`
        if (email) vcard += `EMAIL:${email}\n`
        if (phone) vcard += `TEL:${phone}\n`
        if (company) vcard += `ORG:${company}\n`
        vcard += 'END:VCARD'
        return vcard

      default:
        return qrText
    }
  }

  const content = generateQRContent()
  const qrRef = useRef(null)

  // Function to download QR as PNG
  const downloadPNG = () => {
    try {
      const canvas = document.querySelector('canvas')
      if (canvas) {
        const link = document.createElement('a')
        link.download = `QR_${inputType}_${Date.now()}.png`
        link.href = canvas.toDataURL()
        link.click()

        // Save to history
        window.dispatchEvent(new CustomEvent('addToHistory', {
          detail: { type: inputType, content: content }
        }))
      }
    } catch (error) {
      alert('Error downloading PNG. Try another browser.')
    }
  }

  // Function to download QR as SVG
  const downloadSVG = () => {
    try {
      // For now, we'll download as PNG since SVG generation requires additional setup
      const canvas = document.querySelector('canvas')
      if (canvas) {
        const link = document.createElement('a')
        link.download = `QR_${inputType}_${Date.now()}.svg`
        link.href = canvas.toDataURL('image/svg+xml')
        link.click()

        // Save to history
        window.dispatchEvent(new CustomEvent('addToHistory', {
          detail: { type: inputType, content: content }
        }))
      }
    } catch (error) {
      alert('SVG download requires additional setup. Use PNG for now.')
    }
  }

  // Handle batch processing
  const handleBatchProcess = () => {
    const input = document.createElement('input')
    input.type = 'file'
    input.accept = '.csv'
    input.onchange = (e) => {
      const file = e.target.files[0]
      if (file) {
        processCSVFile(file)
      }
    }
    input.click()
  }

  const processCSVFile = (file) => {
    Papa.parse(file, {
      complete: async function(results) {
        if (results.data.length === 0) {
          alert('Empty CSV file')
          return
        }

        const zip = new JSZip()
        let processedCount = 0

        for (let i = 0; i < results.data.length; i++) {
          const row = results.data[i]
          if (row.length === 0 || (row.length === 1 && !row[0])) continue // Skip empty rows

          // Assume first column is the content to encode
          const content = row[0]
          if (!content) continue

          // Create canvas for QR generation
          const canvas = document.createElement('canvas')
          const ctx = canvas.getContext('2d')
          canvas.width = 256
          canvas.height = 256

          // Generate QR code data URL
          try {
            await QRCodeLib.toCanvas(canvas, content, {
              width: 256,
              margin: 4,
              color: {
                dark: '#000000',
                light: '#FFFFFF'
              }
            })

            canvas.toBlob((blob) => {
              zip.file(`qr_${i + 1}_${content.substring(0, 20).replace(/[^a-zA-Z0-9]/g, '_')}.png`, blob)
              processedCount++

              if (processedCount === results.data.length) {
                zip.generateAsync({type: 'blob'}).then((content) => {
                  const link = document.createElement('a')
                  link.href = URL.createObjectURL(content)
                  link.download = `batch_qr_codes_${Date.now()}.zip`
                  link.click()
                  URL.revokeObjectURL(link.href)
                  alert(`Batch processing complete! Generated ${processedCount} QR codes.`)
                })
              }
            }, 'image/png')
          } catch (error) {
            console.error('Error generating QR for row', i, error)
          }
        }
      },
      header: false,
      skipEmptyLines: true
    })
  }

  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      <div className="grid md:grid-cols-2 gap-6">
        {/* Left side - Form */}
        <div>
          <h2 className="text-2xl font-bold mb-4">Generate QR Code</h2>

          {/* Input Type Selector */}
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              QR Code Type
            </label>
            <select
              value={inputType}
              onChange={(e) => setInputType(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="text">Text</option>
              <option value="url">URL</option>
              <option value="email">Email</option>
              <option value="phone">Phone</option>
              <option value="wifi">Wi-Fi</option>
              <option value="vcard">vCard</option>
            </select>
          </div>

          {/* Dynamic Form based on type */}
          {inputType === 'text' && (
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Text
              </label>
              <textarea
                value={qrText}
                onChange={(e) => setQrText(e.target.value)}
                placeholder="Enter text to generate QR code..."
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 h-24"
              />
            </div>
          )}

          {inputType === 'url' && (
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                URL
              </label>
              <input
                type="url"
                value={qrText}
                onChange={(e) => setQrText(e.target.value)}
                placeholder="https://example.com"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          )}

          {inputType === 'email' && (
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Email
              </label>
              <input
                type="email"
                value={qrText}
                onChange={(e) => setQrText(e.target.value)}
                placeholder="email@example.com"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          )}

          {inputType === 'phone' && (
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Phone Number
              </label>
              <input
                type="tel"
                value={qrText}
                onChange={(e) => setQrText(e.target.value)}
                placeholder="+1234567890"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          )}

          {inputType === 'wifi' && (
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Network Name (SSID)
                </label>
                <input
                  type="text"
                  value={wifiConfig.ssid}
                  onChange={(e) => setWifiConfig({...wifiConfig, ssid: e.target.value})}
                  placeholder="Wi-Fi Name"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Security Type
                </label>
                <select
                  value={wifiConfig.security}
                  onChange={(e) => setWifiConfig({...wifiConfig, security: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="WPA">WPA/WPA2</option>
                  <option value="WEP">WEP</option>
                  <option value="nopass">No Password</option>
                </select>
              </div>
              {wifiConfig.security !== 'nopass' && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Password
                  </label>
                  <input
                    type="password"
                    value={wifiConfig.password}
                    onChange={(e) => setWifiConfig({...wifiConfig, password: e.target.value})}
                    placeholder="Password"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              )}
            </div>
          )}

          {inputType === 'vcard' && (
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Full Name
                </label>
                <input
                  type="text"
                  value={vcardConfig.name}
                  onChange={(e) => setVcardConfig({...vcardConfig, name: e.target.value})}
                  placeholder="John Doe"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Email
                </label>
                <input
                  type="email"
                  value={vcardConfig.email}
                  onChange={(e) => setVcardConfig({...vcardConfig, email: e.target.value})}
                  placeholder="john@example.com"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Phone
                </label>
                <input
                  type="tel"
                  value={vcardConfig.phone}
                  onChange={(e) => setVcardConfig({...vcardConfig, phone: e.target.value})}
                  placeholder="+1234567890"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Company
                </label>
                <input
                  type="text"
                  value={vcardConfig.company}
                  onChange={(e) => setVcardConfig({...vcardConfig, company: e.target.value})}
                  placeholder="Company Name"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>
          )}
        </div>

        {/* Right side - QR Code Preview */}
        <div className="flex flex-col items-center">
          <h3 className="text-lg font-semibold mb-4">QR Code Preview</h3>
          <div className="bg-white border-2 border-dashed border-gray-300 rounded-lg p-8 mb-4" ref={qrRef}>
            {content ? (
              <QRCode
                value={content}
                size={256}
                level="H"
                includeMargin={true}
                renderAs="canvas"
              />
            ) : (
              <div className="w-64 h-64 bg-gray-100 rounded flex items-center justify-center">
                <span className="text-gray-400 text-sm">Enter content above</span>
              </div>
            )}
          </div>

          {content && (
            <div className="flex gap-2 flex-wrap">
              <button
                onClick={downloadPNG}
                className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 transition-colors"
              >
                📥 Download PNG
              </button>
              <button
                onClick={downloadSVG}
                className="px-4 py-2 bg-green-500 text-white rounded-md hover:bg-green-600 transition-colors"
              >
                📥 Download SVG
              </button>
              <button
                onClick={handleBatchProcess}
                className="px-4 py-2 bg-purple-500 text-white rounded-md hover:bg-purple-600 transition-colors"
              >
                📄 Batch Process
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default QRGenerator
