# QRMaster - Complete QR Code Generator & Scanner

A modern, production-ready Progressive Web App (PWA) for generating and scanning QR codes with advanced features.

## Features ✨

- **Multiple QR Types**: Text, URL, Email, Phone, Wi-Fi credentials, vCard contact cards
- **Real-time QR Generation**: Live preview with high-quality QR codes
- **Camera Scanning**: Scan QR codes using your device camera
- **History Management**: Save, search, and manage generated QR codes
- **Batch Processing**: Generate multiple QR codes from CSV files
- **Download Options**: PNG and SVG formats
- **PWA Ready**: Install as a standalone app
- **Responsive Design**: Works on desktop, tablet, and mobile
- **Dark/Light Mode**: Modern UI with Tailwind CSS

## Demo 🚀

A working demo is available at `simple-demo.html` - it runs directly in your browser without requiring any dependencies!

## Setup Instructions 🛠️

### Install Dependencies
```bash
npm install
```

### Development Server
```bash
npm run dev
# Visit http://localhost:5173
```

### Build for Production
```bash
npm run build
npm run preview
```

## File Structure 📁

```
qrmaster/
├── public/
│   ├── index.html          # Main HTML template
│   └── manifest.json       # PWA manifest
├── src/
│   ├── components/
│   │   ├── App.jsx         # Main application component
│   │   ├── QRGenerator.jsx # QR code generation UI
│   │   ├── QRScanner.jsx   # QR code scanning UI
│   │   ├── History.jsx     # History management UI
│   ├── main.jsx            # React application entry point
│   ├── index.css           # Global styles (Tailwind CSS)
│   └── App.css             # Component styles
├── package.json
├── vite.config.js          # Build configuration
├── tailwind.config.js      # Tailwind CSS configuration
└── simple-demo.html        # Standalone working demo
```

## Technology Stack 🛠️

- **Frontend Framework**: React 18 with Hooks
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **QR Generation**: qrcode.react
- **QR Scanning**: html5-qrcode
- **Icons**: Heroicons (via CDN)
- **PWA**: vite-plugin-pwa
- **File Processing**: papaparse (CSV), jszip (archives)
- **Animations**: Framer Motion

## Key Features in Detail 🔍

### QR Generator
- Dynamic form based on selected QR type
- Real-time QR code generation
- Automatic content formatting
- Download as PNG or SVG
- History tracking

### QR Scanner
- Camera permission handling
- Real-time QR detection
- Result processing and actions
- Demo mode for testing

### History Management
- Persistent storage (localStorage)
- Search and filter capabilities
- Bulk operations
- Individual QR regeneration and download

### Batch Processing
- CSV file upload
- Automated QR generation for multiple items
- ZIP download for batch results

## Browser Support 🌐

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## Contributing 🤝

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License 📄

This project is licensed under the ISC License.

## Author 👨‍💻

Dr. Siddalingaiah H S - Complete QR code solution for modern web applications.
