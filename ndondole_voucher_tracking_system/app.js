// Configure PDF.js worker
pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';

const fileInput = document.getElementById('fileInput');
const displayArea = document.getElementById('displayArea');

// File upload handler
fileInput.addEventListener('change', handleFileUpload);

async function handleFileUpload(event) {
    const file = event.target.files[0];
    if (!file) return;
    
    displayArea.innerHTML = '<p class="info">Processing file...</p>';
    
    try {
        const fileExtension = file.name.split('.').pop().toLowerCase();
        
        if (fileExtension === 'pdf') {
            await handlePDF(file);
        } else if (fileExtension === 'txt') {
            await handleTXT(file);
        } else if (fileExtension === 'csv') {
            await handleCSV(file);
        } else {
            showError('Unsupported file type. Please use PDF, TXT, or CSV.');
        }
    } catch (error) {
        showError('Error processing file: ' + error.message);
    }
}

// PDF Handler
async function handlePDF(file) {
    try {
        const arrayBuffer = await file.arrayBuffer();
        const pdf = await pdfjsLib.getDocument({data: arrayBuffer}).promise;
        
        let fullText = '';
        
        for (let i = 1; i <= pdf.numPages; i++) {
            const page = await pdf.getPage(i);
            const textContent = await page.getTextContent();
            const pageText = textContent.items.map(item => item.str).join(' ');
            fullText += pageText + '\n';
        }
        
        parseAndDisplay(fullText);
    } catch (error) {
        showError('Error reading PDF: ' + error.message);
    }
}

// TXT Handler
async function handleTXT(file) {
    try {
        const text = await file.text();
        parseAndDisplay(text);
    } catch (error) {
        showError('Error reading TXT file: ' + error.message);
    }
}

// CSV Handler
async function handleCSV(file) {
    try {
        const text = await file.text();
        const lines = text.split('\n').filter(line => line.trim() !== '');
        
        if (lines.length === 0) {
            displayArea.innerHTML = '<p class="placeholder">No data found in CSV file</p>';
            return;
        }
        
        // Parse CSV and convert to readable format
        let formattedData = '<div class="data-item"><div class="data-label">CSV Data Found:</div></div>';
        
        lines.forEach((line, index) => {
            if (line.trim()) {
                // Simple CSV parsing (assuming comma separated)
                const values = line.split(',').map(val => val.trim());
                
                formattedData += `<div class="data-item">
                    <div class="data-label">Row ${index + 1}:</div>
                    <div class="data-value">${values.join(' | ')}</div>
                </div>`;
            }
        });
        
        displayArea.innerHTML = formattedData;
    } catch (error) {
        showError('Error reading CSV file: ' + error.message);
    }
}

// Parse and display voucher data
function parseAndDisplay(text) {
    // Look for voucher-related patterns in the text
    const vouchers = extractVouchers(text);
    
    if (vouchers.length > 0) {
        displayVouchers(vouchers);
    } else {
        // If no specific vouchers found, show general text
        displayGeneralText(text);
    }
}

// Extract voucher information from text
function extractVouchers(text) {
    const vouchers = [];
    
    // Look for patterns that might indicate vouchers
    // This could include codes, numbers, or specific keywords
    const patterns = [
        /\b([A-Z0-9]{6,})\b/gi, // 6+ character alphanumeric codes
        /\b(NDO[A-Z0-9]{3,})\b/gi, // Codes starting with NDO
        /\b(VOUCHER|CODE)[\s\-_:]*([A-Z0-9]{4,})\b/gi, // VOUCHER/CODE followed by alphanumeric
        /\b([A-Z]{2,}[0-9]{2,}|[0-9]{2,}[A-Z]{2,})\b/gi, // Mixed letter/number combinations
    ];
    
    patterns.forEach(pattern => {
        let match;
        while ((match = pattern.exec(text)) !== null) {
            const code = match[0].toUpperCase();
            if (!vouchers.some(v => v.code === code)) {
                vouchers.push({
                    code: code,
                    status: 'valid',
                    extractedAt: new Date().toLocaleString()
                });
            }
        }
    });
    
    return vouchers;
}

// Display vouchers in a structured format
function displayVouchers(vouchers) {
    let html = '';
    
    html += `<div class="data-item">
        <div class="data-label">Found ${vouchers.length} Voucher${vouchers.length !== 1 ? 's' : ''}</div>
    </div>`;
    
    vouchers.forEach((voucher, index) => {
        html += `<div class="data-item">
            <div class="data-label">Voucher ${index + 1}:</div>
            <div class="data-value">${voucher.code}</div>
            <div class="data-label">Status: <span class="status-${voucher.status}">${voucher.status.toUpperCase()}</span></div>
            <div class="data-label">Extracted: ${voucher.extractedAt}</div>
        </div>`;
    });
    
    displayArea.innerHTML = html;
}

// Display general text content
function displayGeneralText(text) {
    // Limit text display to prevent overwhelming the UI
    const maxLength = 2000;
    const displayText = text.length > maxLength ? text.substring(0, maxLength) + '...' : text;
    
    const paragraphs = displayText.split('\n').filter(p => p.trim() !== '');
    
    if (paragraphs.length > 0) {
        let html = '<div class="data-item"><div class="data-label">File Content:</div></div>';
        
        paragraphs.forEach((paragraph, index) => {
            if (paragraph.trim()) {
                html += `<div class="data-item">
                    <div class="data-value">${paragraph.substring(0, 200)}${paragraph.length > 200 ? '...' : ''}</div>
                </div>`;
            }
        });
        
        displayArea.innerHTML = html;
    } else {
        displayArea.innerHTML = '<p class="placeholder">No readable content found in file</p>';
    }
}

// Helper function to extract values (for future enhancement)
function extractValue(text, keyword) {
    const regex = new RegExp(keyword + '\\s*[:\\-]?\\s*(\\d+|[A-Z0-9]+)', 'i');
    const match = text.match(regex);
    return match ? match[1] : null;
}

// Error display
function showError(message) {
    displayArea.innerHTML = `<div class="error">${message}</div>`;
}

// Success display
function showSuccess(message) {
    displayArea.innerHTML = `<div class="success">${message}</div>`;
}

// Info display
function showInfo(message) {
    displayArea.innerHTML = `<div class="info">${message}</div>`;
}

// Initialize with welcome message
document.addEventListener('DOMContentLoaded', function() {
    showInfo('Ready to process voucher files. Select a PDF, TXT, or CSV file to begin.');
});