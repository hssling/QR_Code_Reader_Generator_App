# QRMaster - QR Code Generator & Scanner

A modern, production-ready Progressive Web App (PWA) built with React + Vite + TailwindCSS.

## 🚀 Features

- **Multi-Type QR Generation**: Text, URL, Email, Phone, Wi-Fi, vCard
- **Real-Time Preview**: Live QR code generation and customization
- **Export Capabilities**: Download QR codes as PNG/SVG
- **Batch Processing**: Generate multiple QR codes from CSV
- **QR Scanning**: Webcam/camera based QR code scanning
- **History Management**: LocalStorage-based history with search functionality
- **PWA**: Offline-capable with service workers
- **Responsive Design**: Works on desktop and mobile devices

## 🛠 Tech Stack

- **Frontend**: React 18 + Vite
- **Styling**: TailwindCSS + Framer Motion
- **QR Generation**: qrcode.react
- **QR Scanning**: html5-qrcode
- **CSV Processing**: papaparse + jszip
- **PWA**: vite-plugin-pwa

## 📦 Installation

> **Note**: Due to Windows environment limitations during development, the dependencies may need manual installation:

```bash
# Install core dependencies
npm install react react-dom qrcode.react html5-qrcode papaparse jszip framer-motion

# Install dev dependencies
npm install -D vite @vitejs/plugin-react vite-plugin-pwa tailwindcss autoprefixer postcss

# Install TailwindCSS
npx tailwindcss init -p
```

## 🚀 Running the Application

```bash
npm run dev
```

Visit `http://localhost:5173` to see the application.

## 🌐 PWA Features

- Install as desktop/mobile app
- Offline functionality
- Auto-updates
- App-like experience

## 📱 Usage

### Generator
1. Select QR code type
2. Fill in the required information
3. Preview the QR code in real-time
4. Download as PNG/SVG

### Scanner
1. Click "Start Scanning"
2. Allow camera permissions
3. Point camera at QR code
4. Results are displayed automatically

### History
1. View previously generated QR codes
2. Search through history
3. Copy, download, or delete items

## 📖 Project Structure

```
src/
├── components/
│   ├── QRGenerator.jsx    # QR code generation component
│   ├── QRScanner.jsx      # QR code scanning component
│   ├── History.jsx        # History management component
├── App.jsx                # Main application component
├── main.jsx               # Application entry point
└── index.css              # Global styles with TailwindCSS

public/
└── index.html            # Main HTML page

vite.config.js             # Vite configuration with PWA
tailwind.config.js         # TailwindCSS configuration
postcss.config.cjs         # PostCSS configuration
```

## 🎨 Features Implemented

### ✅ QR Generation Types
- **Text**: Plain text QR codes
- **URL**: Links and web addresses
- **Email**: Email addresses
- **Phone**: Telephone numbers
- **Wi-Fi**: Network credentials (SSID, password, security type)
- **vCard**: Contact information (name, email, phone, company)

### ✅ Export Formats
- PNG image download
- SVG vector download
- Batch processing (CSV to multiple QR codes)

### ✅ History & Storage
- LocalStorage-based persistence
- Search and filter functionality
- Copy to clipboard
- Delete individual items or clear all

### ✅ PWA Features
- Service worker with auto-update
- App manifest with icons
- Offline capability

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 👨‍💻 Author

**Dr. Siddalingaiah H S**

- Developed with modern web technologies
- PWA-enabled for offline functionality
- Responsive design for all devices

## 📝 License

This project is licensed under the ISC License - see the package.json file for details.

---

**Built with ❤️ by Dr. Siddalingaiah H S**
