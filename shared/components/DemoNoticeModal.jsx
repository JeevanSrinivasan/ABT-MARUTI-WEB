import React, { useEffect } from 'react';

export function DemoNoticeModal({ open, title, targetFile, onClose }) {
  useEffect(() => {
    if (!open) return undefined;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="abt-demo-modal-overlay"
      role="dialog"
      aria-modal="true"
      aria-labelledby="demo-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="abt-demo-modal">
        <div className="abt-demo-modal-badge">
          <i className="fa-solid fa-circle-info" aria-hidden="true" />
          <span>Frontend Demo Mode</span>
        </div>
        <h3 id="demo-modal-title" className="abt-demo-modal-title">
          {title}
        </h3>
        <p className="abt-demo-modal-text">
          In the live production site, this control opens{' '}
          <code>{targetFile}</code>, which requires the ABT PHP backend and
          authentication database. For this internal localhost demonstration,
          backend connections are intentionally disabled.
        </p>
        <button
          type="button"
          className="abt-demo-modal-close"
          onClick={onClose}
        >
          Close Preview Notice
        </button>
      </div>
    </div>
  );
}
