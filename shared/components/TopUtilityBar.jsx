import React from 'react';
import { PHONE_DISPLAY, PHONE_HREF } from '../constants/brand';

export function TopUtilityBar({
  channels,
  adminLabel,
  onAdminClick,
  phoneColor = '#E31B23',
  phoneDisplay = PHONE_DISPLAY,
  phoneHref = PHONE_HREF,
}) {
  return (
    <div className="abt-topbar">
      <div className="abt-container abt-topbar-inner">
        <div className="abt-topbar-channels">
          {channels.map((ch) => {
            const className = `abt-channel-item${ch.active ? ' is-active' : ''}${
              ch.isStatic ? ' is-static' : ''
            }`;

            if (ch.isStatic) {
              return (
                <span key={ch.key} className={className} aria-current="page">
                  <span
                    className="abt-channel-dot"
                    style={{ backgroundColor: ch.dotColor }}
                  />
                  <span>{ch.label}</span>
                </span>
              );
            }

            if (ch.onClick) {
              return (
                <button
                  key={ch.key}
                  type="button"
                  className={className}
                  onClick={ch.onClick}
                >
                  <span
                    className="abt-channel-dot"
                    style={{ backgroundColor: ch.dotColor }}
                  />
                  <span>{ch.label}</span>
                </button>
              );
            }

            return (
              <a key={ch.key} href={ch.href} className={className}>
                <span
                  className="abt-channel-dot"
                  style={{ backgroundColor: ch.dotColor }}
                />
                <span>{ch.label}</span>
              </a>
            );
          })}
        </div>

        <div className="abt-topbar-actions">
          <a href={phoneHref} className="abt-topbar-phone tabular-nums">
            <i
              className="fa-solid fa-phone"
              style={{ color: phoneColor }}
              aria-hidden="true"
            />
            <span>{phoneDisplay}</span>
          </a>
          <button
            type="button"
            className="abt-admin-btn"
            onClick={onAdminClick}
          >
            <i className="fa-solid fa-lock" aria-hidden="true" />
            <span>{adminLabel}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
