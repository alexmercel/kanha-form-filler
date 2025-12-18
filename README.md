# 🐯 Kanha Form Filler

A Chrome extension that automates filling tourist details on the Kanha Tiger Reserve booking form, making safari bookings faster and more convenient.

## ✨ Features

- **Automated Form Filling**: Quickly fill tourist information across multiple rows
- **Secure License System**: SHA-256 hashed license keys with usage limits
- **Data Management**: Built-in editor to manage tourist data
- **Validation**: Dropdown validators for ID proof types and nationalities
- **Modern UI**: Beautiful, responsive interface for data editing
- **Persistent Storage**: Data saved securely in Chrome storage

## 🚀 Installation

### Option 1: Load Unpacked (Development)
1. Download or clone this repository
2. Open Chrome and go to `chrome://extensions/`
3. Enable "Developer mode" (top right)
4. Click "Load unpacked" and select the `kanha-form-filler` folder

### Option 2: Install CRX (Sharing)
1. Use the provided `.crx` file
2. Drag and drop it into `chrome://extensions/`
3. Note: CRX files may be blocked by Chrome for security - use unpacked loading instead

## 📖 Usage

### Getting Started
1. Install the extension
2. Click the extension icon in Chrome toolbar
3. Enter a valid license key (contact developer for keys)
4. Click "Validate Key" to unlock features

### Managing Data
1. Click "Edit Data" to open the data editor
2. Add/edit tourist information:
   - Name, Gender, Age
   - Father's Name, Nationality, ID Proof Type, ID Number
3. Use "Add Tourist" to add more entries
4. Click "Save Data" to persist changes

### Filling Forms
1. Navigate to the Kanha Tiger Reserve booking page
2. Click the extension icon
3. Enter license key and validate
4. Click "Fill Form" to automatically populate tourist details
5. Review and submit the booking

## 🔑 License Keys

The extension uses a secure licensing system. Contact the developer to obtain license keys. Each key has usage limits to prevent abuse.

Available keys include combinations like:
- `tiger2025`
- `kanhatiger`
- `tigerkanha`
- `safari2025`

## 🛠️ Development

### Project Structure
```
kanha-form-filler/
├── manifest.json          # Extension manifest
├── popup.html            # Extension popup interface
├── popup.js              # Popup logic and license validation
├── content.js            # Form filling logic
├── edit.html             # Data editor interface
├── edit.js               # Data editor logic
├── data.json             # Default tourist data
└── README.md             # This file
```

### Building
```bash
# Generate private key for CRX packaging
openssl genrsa -out key.pem 2048

# Package extension (on macOS)
/Applications/Google\ Chrome.app/Contents/MacOS/Google\ Chrome --pack-extension=. --pack-extension-key=key.pem
```

## 🔒 Security

- License keys are hashed using SHA-256 for security
- Data is stored locally in Chrome storage
- No external servers or data transmission
- Usage limits prevent excessive use

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly on the booking site
5. Submit a pull request

## 📄 License

This project is for educational and personal use. Commercial use requires permission.

## ⚠️ Disclaimer

- Use at your own risk
- Ensure compliance with booking site terms of service
- Developer is not responsible for any issues with bookings

## 📞 Support

For license keys or support, contact the repository owner.

---

**Made with ❤️ for Kanha Tiger Reserve visitors**</content>
<parameter name="filePath">/Users/jaishah/Documents/Coding/kanha-form-filler/README.md