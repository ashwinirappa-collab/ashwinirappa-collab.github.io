import { useEffect, useRef, useState } from 'react';
import QRCode from 'qrcode';

export function Icon({ name, size = 22 }) {
  const common = {
    width: size,
    height: size,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.8,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    'aria-hidden': true,
  };
  switch (name) {
    case 'home':
      return (
        <svg {...common}>
          <path d="M4 10.5 12 4l8 6.5V20a1 1 0 0 1-1 1h-5v-6H10v6H5a1 1 0 0 1-1-1z" />
        </svg>
      );
    case 'offers':
      return (
        <svg {...common}>
          <path d="M4 8.5 12 4l8 4.5v7L12 20l-8-4.5z" />
          <path d="M12 12.2 20 8.2M12 12.2V20M12 12.2 4 8.2" />
        </svg>
      );
    case 'qr':
      return (
        <svg {...common}>
          <path d="M5 5h5v5H5zM14 5h5v5h-5zM5 14h5v5H5z" />
          <path d="M14 14h2M18 14v2M14 18h5M18 18v2" />
        </svg>
      );
    case 'bell':
      return (
        <svg {...common}>
          <path d="M6 16.5V11a6 6 0 0 1 12 0v5.5l1.2 1.5H4.8z" />
          <path d="M10 19a2 2 0 0 0 4 0" />
        </svg>
      );
    case 'loyalty':
      return (
        <svg {...common}>
          <path d="M12 3.5 14.2 8l5 .6-3.7 3.4.9 4.9L12 14.8 7.6 16.9l.9-4.9L4.8 8.6 9.8 8z" />
        </svg>
      );
    case 'orders':
      return (
        <svg {...common}>
          <path d="M7 3.5h7l4 4V20a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V4.5a1 1 0 0 1 1-1z" />
          <path d="M14 3.8V8h4.2M8.5 12h7M8.5 16h5" />
        </svg>
      );
    case 'back':
      return (
        <svg {...common}>
          <path d="M15 5 8 12l7 7" />
        </svg>
      );
    case 'heart':
      return (
        <svg {...common}>
          <path d="M12 19s-7-4.4-7-9a4 4 0 0 1 7-2 4 4 0 0 1 7 2c0 4.6-7 9-7 9z" />
        </svg>
      );
    case 'heart-fill':
      return (
        <svg {...common} fill="currentColor" stroke="none">
          <path d="M12 19s-7-4.4-7-9a4 4 0 0 1 7-2 4 4 0 0 1 7 2c0 4.6-7 9-7 9z" />
        </svg>
      );
    case 'search':
      return (
        <svg {...common}>
          <circle cx="11" cy="11" r="6" />
          <path d="m16 16 4 4" />
        </svg>
      );
    case 'chevron':
      return (
        <svg {...common}>
          <path d="m9 6 6 6-6 6" />
        </svg>
      );
    case 'store':
      return (
        <svg {...common}>
          <path d="M4 10h16v9a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1z" />
          <path d="M3 10 5.2 5h13.6L21 10M9 20v-5h6v5" />
        </svg>
      );
    case 'alert':
      return (
        <svg {...common}>
          <path d="M12 8v5" />
          <path d="M12 16.5h.01" />
          <circle cx="12" cy="12" r="8" />
        </svg>
      );
    case 'clock':
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="8" />
          <path d="M12 8v4.5L15 15" />
        </svg>
      );
    case 'plus':
      return (
        <svg {...common}>
          <path d="M12 6v12M6 12h12" />
        </svg>
      );
    case 'minus':
      return (
        <svg {...common}>
          <path d="M6 12h12" />
        </svg>
      );
    case 'bag':
      return (
        <svg {...common}>
          <path d="M6 8h12l-1 12H7L6 8z" />
          <path d="M9 8a3 3 0 0 1 6 0" />
        </svg>
      );
    case 'tote':
      return (
        <svg {...common}>
          <path d="M7 11h10v8.2a1 1 0 0 1-1 1H8a1 1 0 0 1-1-1z" />
          <path d="M9 11c0-2.6.3-4 1.4-4s1.4 1.4 1.4 4" />
          <path d="M12.2 11c0-2.6.3-4 1.4-4s1.4 1.4 1.4 4" />
        </svg>
      );
    case 'info':
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="8" />
          <path d="M12 11v5M12 8h.01" />
        </svg>
      );
    case 'pin':
      return (
        <svg {...common}>
          <path d="M12 21s6-5.2 6-10a6 6 0 1 0-12 0c0 4.8 6 10 6 10z" />
          <circle cx="12" cy="11" r="2" />
        </svg>
      );
    case 'phone':
      return (
        <svg {...common}>
          <path d="M8 3.5h2.2l1 3-1.6 1a12 12 0 0 0 5 5l1-1.6 3 1V18a2 2 0 0 1-2.2 2A15 15 0 0 1 4 7.7 2 2 0 0 1 6 5.5" />
        </svg>
      );
    case 'shield':
      return (
        <svg {...common}>
          <path d="M12 3 5 6v5c0 4.2 2.8 7.2 7 8.8 4.2-1.6 7-4.6 7-8.8V6z" />
          <path d="m9 12 2 2 4-4" />
        </svg>
      );
    case 'share':
      return (
        <svg {...common}>
          <path d="M12 4v10M8.5 7.5 12 4l3.5 3.5" />
          <path d="M6 13v5h12v-5" />
        </svg>
      );
    case 'user':
      return (
        <svg {...common}>
          <circle cx="12" cy="8" r="3" />
          <path d="M5 19a7 7 0 0 1 14 0" />
        </svg>
      );
    case 'ticket':
      return (
        <svg {...common}>
          <path d="M4 8a2 2 0 0 0 2-2h12a2 2 0 0 0 2 2v2a2 2 0 0 1 0 4v2a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-2a2 2 0 0 0 0-4z" />
        </svg>
      );
    case 'percent':
      return (
        <svg {...common}>
          <circle cx="7.5" cy="8" r="2.1" />
          <circle cx="16.5" cy="16" r="2.1" />
          <path d="m17 7-10 11" />
        </svg>
      );
    case 'pencil':
      return (
        <svg {...common}>
          <path d="M13.5 5.5 18.5 10.5 8 21H3v-5z" />
          <path d="m12 7 5 5" />
        </svg>
      );
    case 'card':
      return (
        <svg {...common}>
          <rect x="3" y="6" width="18" height="12" rx="2" />
          <path d="M3 10h18" />
        </svg>
      );
    case 'language':
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="8" />
          <path d="M4 12h16M12 4c2.2 2.4 2.2 13.6 0 16M12 4c-2.2 2.4-2.2 13.6 0 16" />
        </svg>
      );
    case 'moon':
      return (
        <svg {...common}>
          <path d="M16 13.2A6.2 6.2 0 0 1 10.8 8 6.5 6.5 0 1 0 16 13.2z" />
        </svg>
      );
    case 'gear':
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="3" />
          <path d="M12 4v2M12 18v2M4 12h2M18 12h2M6.2 6.2l1.4 1.4M16.4 16.4l1.4 1.4M17.8 6.2l-1.4 1.4M7.6 16.4l-1.4 1.4" />
        </svg>
      );
    case 'help':
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="8" />
          <path d="M9.5 9.5a2.5 2.5 0 1 1 3.6 2.2c-.7.4-1.1.9-1.1 1.8V14" />
          <path d="M12 17h.01" />
        </svg>
      );
    case 'book':
      return (
        <svg {...common}>
          <path d="M5 5.5A2.5 2.5 0 0 1 7.5 3H20v16H7.5A2.5 2.5 0 0 0 5 21.5z" />
          <path d="M5 5.5A2.5 2.5 0 0 1 7.5 8H20" />
        </svg>
      );
    case 'doc':
      return (
        <svg {...common}>
          <path d="M7 3h7l4 4v14H7z" />
          <path d="M14 3v5h5M9 13h6M9 17h4" />
        </svg>
      );
    case 'faq':
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="8" />
          <path d="M9.5 10a2.5 2.5 0 1 1 4.3 1.7C13 12.6 12 13 12 14" />
          <path d="M12 17h.01" />
        </svg>
      );
    case 'logout':
      return (
        <svg {...common}>
          <path d="M10 7V5H5v14h5v-2" />
          <path d="M10 12h9M15 8l4 4-4 4" />
        </svg>
      );
    case 'trash':
      return (
        <svg {...common}>
          <path d="M5 7h14M9 7V5h6v2M8 7l1 12h6l1-12" />
        </svg>
      );
    case 'star':
      return (
        <svg {...common} fill="currentColor" stroke="none">
          <path d="m12 3 2.2 5.2L20 9l-4 3.6 1.2 5.4L12 15.6 6.8 18 8 12.6 4 9l5.8-.8z" />
        </svg>
      );
    case 'gift':
      return (
        <svg {...common}>
          <rect x="4" y="10" width="16" height="9" rx="1" />
          <path d="M4 14h16M12 10v9M12 10c-2-3-5-3-5-1s3 1 5 1 5-1 5-1-3-2-5 1z" />
        </svg>
      );
    case 'check':
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="8" />
          <path d="m8.5 12 2.4 2.4 4.6-5" />
        </svg>
      );
    case 'close':
      return (
        <svg {...common}>
          <path d="M6 6l12 12M18 6 6 18" />
        </svg>
      );
    case 'eye':
      return (
        <svg {...common}>
          <path d="M2 12s4-6 10-6 10 6 10 6-4 6-10 6S2 12 2 12z" />
          <circle cx="12" cy="12" r="2.5" />
        </svg>
      );
    case 'eye-off':
      return (
        <svg {...common}>
          <path d="M4 5 20 19" />
          <path d="M9.5 9.7A3 3 0 0 0 12 15a3 3 0 0 0 2.4-1.2" />
          <path d="M6.2 7.4C3.8 9 2 12 2 12s4 6 10 6c1.6 0 3-.4 4.2-1M10 6.1A10 10 0 0 1 12 6c6 0 10 6 10 6a16 16 0 0 1-2.2 2.8" />
        </svg>
      );
    case 'table':
      return (
        <svg width={size} height={Math.round(size * 0.62)} viewBox="0 0 28 16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M2.2 2.2h23.6v3.1H2.2z" />
          <path d="M4.4 5.3v8.2M23.6 5.3v8.2" />
          <path d="M8 8.4h12M8 11.2h12" />
        </svg>
      );
    case 'wallet':
      return (
        <svg {...common}>
          <rect x="3" y="6" width="18" height="13" rx="2" />
          <path d="M3 10h18M16 14h2" />
        </svg>
      );
    case 'tip':
      return (
        <svg {...common}>
          <rect x="3" y="7" width="18" height="11" rx="2" />
          <circle cx="12" cy="12.5" r="2" />
        </svg>
      );
    case 'points':
      return (
        <svg {...common}>
          <ellipse cx="12" cy="8" rx="7" ry="3" />
          <path d="M5 8v4c0 1.7 3.1 3 7 3s7-1.3 7-3V8" />
          <path d="M5 12v4c0 1.7 3.1 3 7 3s7-1.3 7-3v-4" />
        </svg>
      );
    default:
      return null;
  }
}

export const PHOTOS = {
  burrito: '/images/burrito.jpg',
  bowl: '/images/bowl.jpg',
  taco: '/images/taco.jpg',
  coffee: '/images/coffee.jpg',
  churro: '/images/churros.jpg',
  chips: '/images/chips.jpg',
  toast: '/images/toast.jpg',
  fries: '/images/fries.jpg',
  quesadilla: '/images/quesadilla.jpg',
  nachos: '/images/nachos.jpg',
  salad: '/images/salad.jpg',
  meal: '/images/meal.jpg',
  brekkie: '/images/brekkie.jpg',
};

export const PROMO_PHOTO = {
  double: 'burrito',
  avery: 'meal',
  kimchi: 'bowl',
  brekkie: 'brekkie',
};

export function FoodArt({ kind = 'burrito', photo, large = false }) {
  const src = photo || PHOTOS[kind] || PHOTOS.burrito;
  return (
    <div className={`food ${large ? 'large' : ''}`} aria-hidden="true">
      <img src={src} alt="" />
    </div>
  );
}

export function BackButton({ onClick, light = false }) {
  return (
    <button className={`icon-btn ${light ? 'light' : ''}`} onClick={onClick} aria-label="Back">
      <Icon name="back" />
    </button>
  );
}

export function ScreenHeader({ title, onBack, extra, className = '' }) {
  return (
    <header className={className ? `topbar ${className}` : 'topbar'}>
      {onBack ? <BackButton onClick={onBack} /> : <span />}
      <h1>{title}</h1>
      {extra || <span className="top-spacer" />}
    </header>
  );
}

export function PrimaryButton({ children, onClick, type = 'button', disabled = false }) {
  return (
    <button className="btn primary" type={type} onClick={onClick} disabled={disabled}>
      {children}
    </button>
  );
}

export function GhostButton({ children, onClick }) {
  return (
    <button className="btn ghost" type="button" onClick={onClick}>
      {children}
    </button>
  );
}

export function Sheet({ title, onClose, children, half = false }) {
  const startY = useRef(0);
  const [offset, setOffset] = useState(0);
  const [dragging, setDragging] = useState(false);
  const onPointerDown = (event) => {
    startY.current = event.clientY;
    setDragging(true);
    try {
      event.currentTarget.setPointerCapture(event.pointerId);
    } catch {
      /* synthetic pointers have nothing to capture */
    }
  };
  const onPointerMove = (event) => {
    if (!startY.current) return;
    setOffset(Math.max(0, event.clientY - startY.current));
  };
  const onPointerUp = (event) => {
    const travel = Math.max(0, event.clientY - startY.current);
    startY.current = 0;
    setDragging(false);
    if (travel > 56) onClose();
    else setOffset(0);
  };
  return (
    <div className="sheet-root" onClick={onClose} role="presentation">
      <div
        className={half ? 'sheet glass half' : 'sheet glass'}
        role="dialog"
        aria-label={title || 'Sheet'}
        onClick={(event) => event.stopPropagation()}
        style={{
          transform: offset ? `translateY(${offset}px)` : undefined,
          transition: dragging ? 'none' : 'transform 0.2s ease',
        }}
      >
        <div
          className="grab-hit"
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={onPointerUp}
        >
          <div className="grab" />
        </div>
        {title ? <h2>{title}</h2> : null}
        {children}
      </div>
    </div>
  );
}

export function Empty({ icon, title, body, action, onAction }) {
  return (
    <div className="empty">
      <div className="empty-icon">
        <Icon name={icon} size={28} />
      </div>
      <h2>{title}</h2>
      <p>{body}</p>
      {action ? (
        <button className="btn line" onClick={onAction}>
          {action}
        </button>
      ) : null}
    </div>
  );
}

export function GoogleMark() {
  return <img className="brand-mark" src="/brand/google-g.svg" alt="" width="18" height="18" />;
}

export function AppleMark({ size = 17 }) {
  return <img className="brand-mark apple-mark" src="/brand/apple.svg" alt="" width={Math.round(size * 0.82)} height={size} />;
}

export function MemberQr({ value }) {
  const [svg, setSvg] = useState('');
  useEffect(() => {
    let live = true;
    QRCode.toString(value, {
      type: 'svg',
      margin: 1,
      width: 196,
      color: { dark: '#111111', light: '#ffffff' },
    }).then((markup) => {
      if (live) setSvg(markup);
    });
    return () => {
      live = false;
    };
  }, [value]);
  return <div className="qr-real" role="img" aria-label={value} dangerouslySetInnerHTML={{ __html: svg }} />;
}

export function TabBar({ current, onChange }) {
  const tabs = [
    ['home', 'Home', 'home'],
    ['offers', 'Offers', 'offers'],
    ['loyalty', 'Loyalty', 'loyalty'],
    ['notifications', 'Alerts', 'bell'],
    ['profile', 'Profile', 'user'],
  ];
  return (
    <nav className="tabbar glass" aria-label="Primary">
      {tabs.map(([id, label, icon]) => (
        <button
          key={id}
          type="button"
          className={current === id ? 'active' : ''}
          onClick={() => onChange(id)}
          aria-current={current === id ? 'page' : undefined}
        >
          <Icon name={icon} size={22} />
          <span>{label}</span>
        </button>
      ))}
    </nav>
  );
}

export function Qty({ value, onChange }) {
  return (
    <div className="qty">
      <button aria-label={value === 1 ? 'Remove' : 'Decrease'} onClick={() => onChange(value - 1)}>
        <Icon name="trash" size={14} />
      </button>
      <span>{value}</span>
      <button aria-label="Increase" onClick={() => onChange(value + 1)}>
        +
      </button>
    </div>
  );
}
