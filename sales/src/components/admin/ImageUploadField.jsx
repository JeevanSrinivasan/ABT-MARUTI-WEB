import React, { useEffect, useRef, useState } from 'react';
import {
  compressImageUnder2MB,
  formatFileSize,
} from '../../utils/imageCompressor';

export function ImageUploadField({
  label = 'Car Image (Max 2 MB)',
  imageSrc,
  fallbackSrc,
  alt = 'Preview',
  maxWidth = 1000,
  onChangeImage,
  onNotify,
}) {
  const inputRef = useRef(null);
  const [compressInfo, setCompressInfo] = useState(null);
  const [error, setError] = useState('');
  const [processing, setProcessing] = useState(false);

  useEffect(() => {
    if (!imageSrc) {
      setCompressInfo(null);
      setError('');
      if (inputRef.current) {
        inputRef.current.value = '';
      }
    }
  }, [imageSrc]);

  const handleFileChange = async (event) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setProcessing(true);
    setError('');
    try {
      const result = await compressImageUnder2MB(file, { maxWidth });
      setCompressInfo({
        fileName: result.fileName,
        original: formatFileSize(result.originalBytes),
        compressed: formatFileSize(result.compressedBytes),
      });
      onChangeImage(result.dataUrl);
      if (onNotify) {
        onNotify(
          `Uploaded ${result.fileName} (${formatFileSize(
            result.originalBytes
          )} → ${formatFileSize(result.compressedBytes)}, under 2 MB).`
        );
      }
    } catch (err) {
      setError(err.message || 'Image upload failed.');
    } finally {
      setProcessing(false);
      if (inputRef.current) {
        inputRef.current.value = '';
      }
    }
  };

  const displaySrc = imageSrc || fallbackSrc;

  return (
    <div className="admin-field" style={{ marginBottom: 0 }}>
      <label className="admin-label">{label}</label>
      <div className="admin-upload-box">
        {displaySrc ? (
          <img
            src={displaySrc}
            alt={alt}
            className="admin-upload-thumb"
            onError={(e) => {
              if (fallbackSrc && e.currentTarget.src !== fallbackSrc) {
                e.currentTarget.src = fallbackSrc;
              }
            }}
          />
        ) : (
          <div className="admin-upload-thumb is-empty" aria-hidden="true">
            <i className="fa-regular fa-image" />
          </div>
        )}

        <div className="admin-upload-meta">
          <div className="admin-upload-actions">
            <label className="admin-choose-file-btn">
              <i className="fa-solid fa-folder-open" aria-hidden="true" />
              <span>{processing ? 'Compressing...' : 'Choose File'}</span>
              <input
                ref={inputRef}
                type="file"
                accept="image/*"
                hidden
                disabled={processing}
                onChange={handleFileChange}
              />
            </label>
            <span className="admin-upload-limit">Auto-compress ≤ 2 MB</span>
          </div>

          {compressInfo ? (
            <p className="admin-upload-status is-success">
              {compressInfo.fileName} ({compressInfo.original} →{' '}
              {compressInfo.compressed})
            </p>
          ) : (
            <p className="admin-upload-status">
              {imageSrc?.startsWith('data:image/')
                ? 'Uploaded local company image active'
                : imageSrc
                  ? 'Default dealership photo active — choose file to replace'
                  : 'No file chosen — click Choose File to upload'}
            </p>
          )}

          {error && <p className="admin-upload-error">{error}</p>}
        </div>
      </div>
    </div>
  );
}
