import { useEffect, useRef, useState } from 'react';
import { FONTS, PRESETS, applyBrand, ensureGoogleFonts, loadBrand, resolvedTint, saveBrand, tintFrom } from './brand';

function parseHex(value) {
  const raw = String(value || '').trim().replace(/^#/, '');
  if (/^[0-9a-fA-F]{3}$/.test(raw)) {
    return `#${raw.split('').map((digit) => digit + digit).join('').toLowerCase()}`;
  }
  if (/^[0-9a-fA-F]{6}$/.test(raw)) return `#${raw.toLowerCase()}`;
  return null;
}

function HexField({ label, value, onChange }) {
  const [draft, setDraft] = useState(value);
  useEffect(() => setDraft(value), [value]);
  const commit = () => {
    const next = parseHex(draft);
    if (!next) {
      setDraft(value);
      return;
    }
    setDraft(next);
    if (next !== value.toLowerCase()) onChange(next);
  };
  return (
    <label className="brand-field">
      <span>{label}</span>
      <span className="brand-hex">
        <input type="color" aria-label={label} value={value} onChange={(event) => onChange(event.target.value)} />
        <input
          value={draft}
          spellCheck={false}
          aria-label={`${label} hex`}
          onChange={(event) => setDraft(event.target.value)}
          onKeyDown={(event) => {
            if (event.key !== 'Enter') return;
            event.preventDefault();
            commit();
          }}
          onBlur={commit}
        />
      </span>
    </label>
  );
}

function FontMenu({ value, onChange }) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [box, setBox] = useState(null);
  const root = useRef(null);
  const list = useRef(null);
  const search = useRef(null);
  const catalog = [...FONTS].sort((a, b) => a.name.localeCompare(b.name));
  const current = catalog.find((font) => font.name === value) || catalog.find((font) => font.name === 'Manrope');
  const shown = catalog.filter((font) => font.name.toLowerCase().includes(query.trim().toLowerCase()));

  useEffect(() => {
    if (!open) return undefined;
    ensureGoogleFonts(FONTS.filter((font) => font.google));
    const close = (event) => {
      if (!root.current?.contains(event.target)) setOpen(false);
    };
    const onKey = (event) => {
      if (event.key === 'Escape') setOpen(false);
    };
    document.addEventListener('pointerdown', close);
    document.addEventListener('keydown', onKey);
    search.current?.focus();
    const chosen = list.current?.querySelector('[aria-selected="true"]');
    chosen?.scrollIntoView({ block: 'nearest' });
    return () => {
      document.removeEventListener('pointerdown', close);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const toggle = () => {
    if (open) {
      setOpen(false);
      return;
    }
    const rect = root.current.getBoundingClientRect();
    setBox({
      left: rect.left,
      width: rect.width,
      bottom: window.innerHeight - rect.top + 4,
      maxHeight: Math.max(180, Math.min(380, rect.top - 16)),
    });
    setQuery('');
    setOpen(true);
  };

  return (
    <div className="font-menu" ref={root}>
      <button type="button" className="font-menu-value" aria-expanded={open} aria-haspopup="listbox" onClick={toggle}>
        <span style={{ fontFamily: current.family }}>{current.name}</span>
      </button>
      {open ? (
        <div
          className="font-menu-pop"
          role="listbox"
          aria-label="Fonts"
          ref={list}
          style={{ left: box.left, width: box.width, bottom: box.bottom, maxHeight: box.maxHeight }}
        >
          <input
            ref={search}
            className="font-menu-search"
            placeholder="Search fonts"
            aria-label="Search fonts"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
          {shown.length ? (
            shown.map((font) => (
              <button
                key={font.name}
                type="button"
                role="option"
                aria-selected={font.name === current.name}
                style={{ fontFamily: font.family }}
                onClick={() => {
                  onChange(font.name);
                  setOpen(false);
                }}
              >
                {font.name}
              </button>
            ))
          ) : (
            <p className="font-menu-empty">No fonts</p>
          )}
        </div>
      ) : null}
    </div>
  );
}

export function BrandPanel() {
  const [brand, setBrand] = useState(loadBrand);
  const [open, setOpen] = useState(false);

  function update(next) {
    applyBrand(next);
    saveBrand(next);
    setBrand(next);
  }

  const tint = resolvedTint(brand);

  return (
    <aside className={open ? 'brand-panel open' : 'brand-panel'}>
      <button
        type="button"
        className="brand-toggle"
        aria-expanded={open}
        onClick={() => setOpen((value) => !value)}
      >
        <i style={{ background: brand.primary }} />
        <span>{open ? 'Close' : 'Brand'}</span>
      </button>
      <div className="brand-body">
      <p className="brand-kicker">Outside the app</p>
      <h2>Brand</h2>
      <div className="brand-presets">
        {PRESETS.map((preset) => {
          const tint = preset.tint || 'auto';
          const selected = brand.primary === preset.primary && brand.tint === tint;
          return (
            <button
              key={preset.id}
              type="button"
              className={selected ? 'on' : ''}
              onClick={() => update({ ...brand, primary: preset.primary, tint })}
            >
              <i style={{ background: preset.primary }} />
              {preset.tint ? <i style={{ background: preset.tint }} /> : null}
              {preset.name}
            </button>
          );
        })}
      </div>
      <HexField
        label="Primary"
        value={brand.primary}
        onChange={(primary) => update({ ...brand, primary })}
      />
      <HexField
        label="Secondary"
        value={tint}
        onChange={(next) => update({ ...brand, tint: next === tintFrom(brand.primary) ? 'auto' : next })}
      />
      {brand.tint !== 'auto' ? (
        <button type="button" className="brand-reset" onClick={() => update({ ...brand, tint: 'auto' })}>
          Match secondary to primary
        </button>
      ) : null}
      <label className="brand-field">
        <span>Type</span>
        <FontMenu value={brand.font} onChange={(font) => update({ ...brand, font })} />
      </label>
      </div>
    </aside>
  );
}
