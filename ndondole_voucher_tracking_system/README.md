# Ndondole Voucher Tracking System

Universal web application for tracking vouchers on ALL devices (iPhone, Android, Desktop, Laptop, Tablet) with premium gold & black design.

## 🌐 Live Application
**Access URL:** https://ndondole.github.io/ndondole_voucher_tracking_system/

## ✨ Features
- **Universal Access**: Works on all devices and browsers
- **Premium Design**: Gold & black luxury interface
- **Interactive Tracking**: Click vouchers to toggle status (Green = Available, Red = Used)
- **Real-time Statistics**: Live counters for total, available, and used vouchers
- **File Import**: Supports PDF, TXT, and CSV files
- **Search & Filter**: Find vouchers quickly
- **Export Functionality**: Download voucher reports as CSV
- **Responsive Design**: Optimized for all screen sizes
- **Offline Support**: Data stored locally in browser

## 📱 Device Compatibility
- **Mobile**: iPhone, Android phones
- **Tablet**: iPad, Android tablets
- **Desktop**: Windows, macOS, Linux computers
- **Browser**: Chrome, Firefox, Safari, Edge

## 🚀 Quick Start
1. Visit: https://ndondole.github.io/ndondole_voucher_tracking_system/
2. Click "Import Vouchers"
3. Upload a PDF, TXT, or CSV file
4. Track and manage your vouchers

## 📁 File Format Support

### CSV Files
```
voucher_code,status
ABC123,available
XYZ789,used
234531,available
```

### TXT Files
Plain text with voucher codes (one per line):
```
ABC123
XYZ789
234531
```

### PDF Files
Automatically extracts text content and identifies voucher codes

## 🔧 Advanced Features

### Search Functionality
- Real-time search as you type
- Searches through all voucher codes
- Case-insensitive matching

### Filtering Options
- **All**: Show all vouchers
- **Available**: Show only available vouchers
- **Used**: Show only used vouchers

### Export Capabilities
- Export all vouchers to CSV format
- Includes code, status, creation date, and last update
- Automatic filename with current date

### Cleanup Features
- **Clean Used Vouchers**: Remove only vouchers marked as "used" while preserving "available" vouchers
- **Reset All**: Clear all vouchers from the system
- Enhanced safety confirmations with detailed statistics
- Visual button states (disabled when no applicable vouchers exist)
- Comprehensive success/failure feedback

### Data Integrity & Duplicate Prevention
- **Automatic Duplicate Detection**: Prevents re-adding existing vouchers during imports
- **Case-Insensitive Matching**: Handles vouchers regardless of capitalization differences
- **Data Validation**: Ensures all voucher records maintain required fields and proper formatting
- **Corruption Recovery**: Automatically cleans corrupted data and maintains valid records
- **Automatic Processing**: Files are processed seamlessly without manual intervention
- **Status Preservation**: Maintains voucher status (available/used) across sessions

## 🛠️ Technical Details
- **Architecture**: Single-page application (SPA)
- **Storage**: Client-side localStorage
- **Dependencies**: PDF.js for PDF processing
- **Hosting**: GitHub Pages
- **Performance**: Optimized for fast loading on all devices

## 🔒 Security
- All processing happens client-side
- No data sent to external servers
- Secure file handling with validation
- XSS protection implemented

## 🎨 Design Elements
- Gold (#FFD700) and black color scheme
- Smooth animations and transitions
- Responsive grid layout
- Touch-friendly interface
- Premium card designs with hover effects

## 📞 Support
For issues or questions, please check the GitHub repository or create an issue.

## 📄 License
This project is open source and available under the MIT License.