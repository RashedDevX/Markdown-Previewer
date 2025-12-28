const input = document.getElementById('markdown-input');
const output = document.getElementById('preview-output');
const stats = document.getElementById('stats-display');

// 1. Function to Update Preview & Stats
function updateUI() {
    const rawValue = input.value;
    
    // Markdown to HTML
    output.innerHTML = marked.parse(rawValue);
    
    // Syntax Highlighting
    Prism.highlightAllUnder(output);

    // Update Word/Char Count
    const text = rawValue.trim();
    const words = text ? text.split(/\s+/).length : 0;
    const chars = text.length;
    stats.innerText = `Words: ${words} | Chars: ${chars}`;

    // Auto-save to LocalStorage
    localStorage.setItem('dualpane-content', rawValue);
}

// 2. Scroll Synchronization Logic
input.addEventListener('scroll', () => {
    const scrollPercentage = input.scrollTop / (input.scrollHeight - input.clientHeight);
    output.scrollTop = scrollPercentage * (output.scrollHeight - output.clientHeight);
});

// 3. Event Listener for Input
input.addEventListener('input', updateUI);

// 4. Load Saved Content & Initialize
window.onload = () => {
    const saved = localStorage.getItem('dualpane-content');
    if (saved) {
        input.value = saved;
    }
    updateUI();
};

// 5. Download Functionality
function downloadFile(type) {
    let content = "";
    let fileName = `document.${type}`;
    let mimeType = "text/plain";

    if (type === 'md') {
        content = input.value;
    } else {
        content = `
        <!DOCTYPE html>
        <html>
        <head>
            <meta charset="UTF-8">
            <style>
                body { font-family: sans-serif; padding: 40px; line-height: 1.6; color: #333; max-width: 800px; margin: auto; }
                pre { background: #f4f4f4; padding: 15px; border-radius: 5px; overflow-x: auto; }
                code { background: #eee; padding: 2px 5px; border-radius: 3px; }
            </style>
        </head>
        <body>${output.innerHTML}</body>
        </html>`;
        mimeType = "text/html";
    }

    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = fileName;
    a.click();
    URL.revokeObjectURL(url);
}