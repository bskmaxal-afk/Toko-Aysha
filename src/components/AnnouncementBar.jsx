import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, ArrowRight, X } from 'lucide-react';
import { storeConfig } from '../data/storeConfig';

export default function AnnouncementBar() {
  const [isVisible, setIsVisible] = useState(true);
  const config = storeConfig.announcement;

  if (!config.enabled || !isVisible) return null;

  return (
    <div
      className="announcement-bar"
      style={{
        backgroundColor: 'var(--color-primary)',
        color: '#FFFFFF',
        fontSize: '0.75rem',
        fontWeight: 600,
        padding: '0.45rem 2.5rem 0.45rem var(--space-4)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
        zIndex: 100,
        letterSpacing: '0.015em',
        borderBottom: '1px solid rgba(154, 111, 36, 0.35)',
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '0.5rem',
          textAlign: 'center',
          flexWrap: 'wrap',
          justifyContent: 'center',
        }}
      >
        <Sparkles size={13} style={{ color: '#FDE68A', flexShrink: 0 }} />
        <span>{config.message}</span>
        {config.linkUrl && config.linkText && (
          <Link
            to={config.linkUrl}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.25rem',
              color: '#FDE68A',
              textDecoration: 'underline',
              textUnderlineOffset: '2px',
              fontWeight: 700,
              marginLeft: '0.25rem',
            }}
          >
            <span>{config.linkText}</span>
            <ArrowRight size={12} />
          </Link>
        )}
      </div>

      <button
        type="button"
        onClick={() => setIsVisible(false)}
        aria-label="Dismiss announcement"
        style={{
          position: 'absolute',
          right: '0.85rem',
          background: 'none',
          border: 'none',
          color: 'rgba(255, 255, 255, 0.75)',
          cursor: 'pointer',
          padding: '0.25rem',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <X size={14} />
      </button>
    </div>
  );
}
