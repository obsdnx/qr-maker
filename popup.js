const input = document.getElementById('urlInput');
const clearBtn = document.getElementById('clearBtn');
const qrDiv = document.getElementById('qrCanvas');
const placeholder = document.getElementById('qrPlaceholder');
const qrWrapper = document.getElementById('qrWrapper');
const actions = document.getElementById('actions');
const downloadBtn = document.getElementById('downloadBtn');
const copyBtn = document.getElementById('copyBtn');
const toast = document.getElementById('toast');

let debounceTimer = null;
let toastTimer = null;
let qrInstance = null;

// Auto-fill current tab URL on open
chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
  const url = tabs[0]?.url;
  if (url && !url.startsWith('chrome://') && !url.startsWith('about:')) {
    input.value = url;
    clearBtn.classList.add('visible');
    generateQR(url);
  }
});

input.addEventListener('input', () => {
  const val = input.value.trim();
  clearBtn.classList.toggle('visible', val.length > 0);
  clearTimeout(debounceTimer);
  if (val.length === 0) {
    showPlaceholder();
    return;
  }
  debounceTimer = setTimeout(() => generateQR(val), 300);
});

clearBtn.addEventListener('click', () => {
  input.value = '';
  clearBtn.classList.remove('visible');
  showPlaceholder();
  input.focus();
});

downloadBtn.addEventListener('click', () => {
  const canvas = qrDiv.querySelector('canvas');
  if (!canvas) return;
  const link = document.createElement('a');
  link.download = 'qr-code.png';
  link.href = canvas.toDataURL('image/png');
  link.click();
  showToast('Downloaded!');
});

copyBtn.addEventListener('click', async () => {
  const canvas = qrDiv.querySelector('canvas');
  if (!canvas) return;
  try {
    canvas.toBlob(async (blob) => {
      await navigator.clipboard.write([
        new ClipboardItem({ 'image/png': blob })
      ]);
      showToast('Copied to clipboard!');
    });
  } catch {
    showToast('Copy not supported here');
  }
});

function generateQR(text) {
  qrDiv.innerHTML = '';
  try {
    qrInstance = new QRCode(qrDiv, {
      text,
      width: 220,
      height: 220,
      colorDark: '#0f0f11',
      colorLight: '#ffffff',
      correctLevel: QRCode.CorrectLevel.H,
    });
    placeholder.style.display = 'none';
    qrDiv.style.display = 'block';
    qrWrapper.classList.add('has-qr');
    actions.style.display = 'flex';
  } catch {
    showPlaceholder();
  }
}

function showPlaceholder() {
  qrDiv.style.display = 'none';
  qrDiv.innerHTML = '';
  placeholder.style.display = 'flex';
  qrWrapper.classList.remove('has-qr');
  actions.style.display = 'none';
  qrInstance = null;
}

function showToast(msg) {
  clearTimeout(toastTimer);
  toast.textContent = msg;
  toast.classList.add('show');
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2000);
}
