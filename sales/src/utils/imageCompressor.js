const TWO_MB_BYTES = 2 * 1024 * 1024;

export function formatFileSize(bytes) {
  const num = Number(bytes) || 0;
  if (num < 1024) return `${num} B`;
  if (num < 1024 * 1024) return `${Math.round(num / 1024)} KB`;
  return `${(num / (1024 * 1024)).toFixed(2)} MB`;
}

function estimateDataUrlBytes(dataUrl) {
  const commaIdx = dataUrl.indexOf(',');
  const base64 = commaIdx >= 0 ? dataUrl.slice(commaIdx + 1) : dataUrl;
  return Math.round((base64.length * 3) / 4);
}

function loadImageElement(src) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error('Failed to load selected image file.'));
    img.src = src;
  });
}

function readFileAsDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = () => reject(new Error('Failed to read selected file.'));
    reader.readAsDataURL(file);
  });
}

/**
 * Compresses an uploaded image file on canvas so the result is always <= 2 MB
 * (and compact enough for reliable browser storage).
 */
export async function compressImageUnder2MB(
  file,
  { maxWidth = 1200, maxTargetBytes = 450 * 1024, hardLimitBytes = TWO_MB_BYTES } = {}
) {
  if (!file || !file.type.startsWith('image/')) {
    throw new Error('Please choose a valid image file (JPG, PNG, WEBP, etc.).');
  }

  const rawDataUrl = await readFileAsDataUrl(file);
  const img = await loadImageElement(rawDataUrl);

  let width = img.naturalWidth || img.width;
  let height = img.naturalHeight || img.height;

  if (width > maxWidth) {
    const ratio = maxWidth / width;
    width = Math.round(width * ratio);
    height = Math.round(height * ratio);
  }

  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    throw new Error('Browser canvas is unavailable for image compression.');
  }

  let quality = 0.86;
  let outputDataUrl = '';
  let outputBytes = Infinity;

  // Progressively adjust quality and dimensions until comfortably under target & hard 2MB cap
  for (let pass = 0; pass < 7; pass += 1) {
    canvas.width = Math.max(1, width);
    canvas.height = Math.max(1, height);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

    outputDataUrl = canvas.toDataURL('image/jpeg', quality);
    outputBytes = estimateDataUrlBytes(outputDataUrl);

    if (outputBytes <= maxTargetBytes && outputBytes <= hardLimitBytes) {
      break;
    }

    if (quality > 0.56) {
      quality = Number((quality - 0.12).toFixed(2));
    } else {
      width = Math.round(width * 0.8);
      height = Math.round(height * 0.8);
      quality = 0.72;
    }
  }

  if (outputBytes > hardLimitBytes) {
    throw new Error('Unable to compress this image under 2 MB. Please choose a smaller file.');
  }

  return {
    dataUrl: outputDataUrl,
    fileName: file.name,
    originalBytes: file.size,
    compressedBytes: outputBytes,
    width: canvas.width,
    height: canvas.height,
  };
}
