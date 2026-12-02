const KEY = 'gyg-glass-brand';

export const FONTS = [
  { name: 'Anton', family: '"Anton", sans-serif', google: 'Anton', weights: '400' },
  { name: 'Archivo', family: '"Archivo", sans-serif', google: 'Archivo' },
  { name: 'Arial', family: 'Arial, Helvetica, sans-serif' },
  { name: 'Arial Black', family: '"Arial Black", sans-serif' },
  { name: 'Avenir', family: 'Avenir, "Avenir Next", sans-serif' },
  { name: 'Barlow', family: '"Barlow", sans-serif', google: 'Barlow' },
  { name: 'Baskerville', family: 'Baskerville, "Libre Baskerville", serif' },
  { name: 'Bebas Neue', family: '"Bebas Neue", sans-serif', google: 'Bebas Neue', weights: '400' },
  { name: 'Bitter', family: '"Bitter", serif', google: 'Bitter' },
  { name: 'Cabin', family: '"Cabin", sans-serif', google: 'Cabin' },
  { name: 'Caveat', family: '"Caveat", cursive', google: 'Caveat' },
  { name: 'Comfortaa', family: '"Comfortaa", sans-serif', google: 'Comfortaa' },
  { name: 'Comic Sans MS', family: '"Comic Sans MS", "Comic Sans", cursive' },
  { name: 'Courier New', family: '"Courier New", Courier, monospace' },
  { name: 'Crimson Text', family: '"Crimson Text", serif', google: 'Crimson Text' },
  { name: 'Didot', family: 'Didot, "Playfair Display", serif' },
  { name: 'DM Sans', family: '"DM Sans", sans-serif', google: 'DM Sans' },
  { name: 'EB Garamond', family: '"EB Garamond", serif', google: 'EB Garamond' },
  { name: 'Fira Sans', family: '"Fira Sans", sans-serif', google: 'Fira Sans' },
  { name: 'Futura', family: 'Futura, "Trebuchet MS", sans-serif' },
  { name: 'Georgia', family: 'Georgia, serif' },
  { name: 'Gill Sans', family: '"Gill Sans", "Gill Sans MT", Calibri, sans-serif' },
  { name: 'Helvetica Neue', family: '"Helvetica Neue", Helvetica, Arial, sans-serif' },
  { name: 'IBM Plex Sans', family: '"IBM Plex Sans", sans-serif', google: 'IBM Plex Sans' },
  { name: 'Impact', family: 'Impact, Haettenschweiler, sans-serif' },
  { name: 'Inter', family: '"Inter", sans-serif', google: 'Inter' },
  { name: 'Josefin Sans', family: '"Josefin Sans", sans-serif', google: 'Josefin Sans' },
  { name: 'Karla', family: '"Karla", sans-serif', google: 'Karla' },
  { name: 'Lato', family: '"Lato", sans-serif', google: 'Lato' },
  { name: 'Lexend', family: '"Lexend", sans-serif', google: 'Lexend' },
  { name: 'Libre Baskerville', family: '"Libre Baskerville", serif', google: 'Libre Baskerville' },
  { name: 'Libre Franklin', family: '"Libre Franklin", sans-serif', google: 'Libre Franklin' },
  { name: 'Lobster', family: '"Lobster", cursive', google: 'Lobster', weights: '400' },
  { name: 'Manrope', family: '"Manrope", sans-serif', google: 'Manrope' },
  { name: 'Menlo', family: 'Menlo, Consolas, monospace' },
  { name: 'Merriweather', family: '"Merriweather", serif', google: 'Merriweather' },
  { name: 'Montserrat', family: '"Montserrat", sans-serif', google: 'Montserrat' },
  { name: 'Nunito', family: '"Nunito", sans-serif', google: 'Nunito' },
  { name: 'Open Sans', family: '"Open Sans", sans-serif', google: 'Open Sans' },
  { name: 'Oswald', family: '"Oswald", sans-serif', google: 'Oswald' },
  { name: 'Outfit', family: '"Outfit", sans-serif', google: 'Outfit' },
  { name: 'Pacifico', family: '"Pacifico", cursive', google: 'Pacifico', weights: '400' },
  { name: 'Palatino', family: 'Palatino, "Palatino Linotype", serif' },
  { name: 'Playfair Display', family: '"Playfair Display", serif', google: 'Playfair Display' },
  { name: 'Plus Jakarta Sans', family: '"Plus Jakarta Sans", sans-serif', google: 'Plus Jakarta Sans' },
  { name: 'Poppins', family: '"Poppins", sans-serif', google: 'Poppins' },
  { name: 'PT Sans', family: '"PT Sans", sans-serif', google: 'PT Sans' },
  { name: 'PT Serif', family: '"PT Serif", serif', google: 'PT Serif' },
  { name: 'Quicksand', family: '"Quicksand", sans-serif', google: 'Quicksand' },
  { name: 'Raleway', family: '"Raleway", sans-serif', google: 'Raleway' },
  { name: 'Roboto', family: '"Roboto", sans-serif', google: 'Roboto' },
  { name: 'Roboto Condensed', family: '"Roboto Condensed", sans-serif', google: 'Roboto Condensed' },
  { name: 'Roboto Mono', family: '"Roboto Mono", monospace', google: 'Roboto Mono' },
  { name: 'Rubik', family: '"Rubik", sans-serif', google: 'Rubik' },
  { name: 'Source Sans 3', family: '"Source Sans 3", sans-serif', google: 'Source Sans 3' },
  { name: 'Space Grotesk', family: '"Space Grotesk", sans-serif', google: 'Space Grotesk' },
  { name: 'Spectral', family: '"Spectral", serif', google: 'Spectral' },
  { name: 'Tahoma', family: 'Tahoma, sans-serif' },
  { name: 'Times New Roman', family: '"Times New Roman", Times, serif' },
  { name: 'Trebuchet MS', family: '"Trebuchet MS", sans-serif' },
  { name: 'Ubuntu', family: '"Ubuntu", sans-serif', google: 'Ubuntu' },
  { name: 'Verdana', family: 'Verdana, sans-serif' },
  { name: 'Work Sans', family: '"Work Sans", sans-serif', google: 'Work Sans' },
];

const loadedFonts = new Set();

export function fontChoice(name) {
  return FONTS.find((entry) => entry.name === name) || FONTS.find((entry) => entry.name === DEFAULT_BRAND.font);
}

export function ensureGoogleFonts(entries) {
  const fresh = entries.filter((entry) => entry.google && !loadedFonts.has(entry.google));
  fresh.forEach((entry) => loadedFonts.add(entry.google));
  if (!fresh.length && document.getElementById('gyg-google-fonts')) return;
  const families = FONTS.filter((entry) => entry.google && loadedFonts.has(entry.google));
  const query = families
    .map((entry) => `family=${entry.google.replace(/ /g, '+')}:wght@${entry.weights || '400;700'}`)
    .join('&');
  let link = document.getElementById('gyg-google-fonts');
  if (!link) {
    link = document.createElement('link');
    link.id = 'gyg-google-fonts';
    link.rel = 'stylesheet';
    document.head.appendChild(link);
  }
  link.href = `https://fonts.googleapis.com/css2?${query}&display=swap`;
}

export const PRESETS = [
  { id: 'texas', name: 'Texas Chicken', primary: '#ffd000' },
  { id: 'panda', name: 'Foodpanda', primary: '#e41b71' },
  { id: 'texas-brand', name: 'Texas', primary: '#f7be00', tint: '#d23f1f' },
  { id: 'ink', name: 'Ink', primary: '#1a1a1a' },
];

export const DEFAULT_BRAND = { primary: '#ffd000', tint: 'auto', font: 'Times New Roman' };

function normalize(hex) {
  return /^#[0-9a-fA-F]{6}$/.test(hex || '') ? hex.toLowerCase() : null;
}

function channels(hex) {
  const n = parseInt(hex.slice(1), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

function hexFrom(r, g, b) {
  return `#${[r, g, b]
    .map((v) => Math.round(Math.min(255, Math.max(0, v))).toString(16).padStart(2, '0'))
    .join('')}`;
}

function mix(hex, other, amount) {
  const a = channels(hex);
  const b = channels(other);
  return hexFrom(
    a[0] + (b[0] - a[0]) * amount,
    a[1] + (b[1] - a[1]) * amount,
    a[2] + (b[2] - a[2]) * amount,
  );
}

function luma(hex) {
  const linear = channels(hex).map((v) => {
    const c = v / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * linear[0] + 0.7152 * linear[1] + 0.0722 * linear[2];
}

function hue(hex) {
  const [r, g, b] = channels(hex).map((v) => v / 255);
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const d = max - min;
  if (d === 0) return 49;
  let h;
  if (max === r) h = ((g - b) / d) % 6;
  else if (max === g) h = (b - r) / d + 2;
  else h = (r - g) / d + 4;
  if (h < 0) h += 6;
  return h * 60;
}

export function tintFrom(primary) {
  return mix(primary, '#ffffff', 0.84);
}

export function loadBrand() {
  try {
    const raw = JSON.parse(localStorage.getItem(KEY) || 'null');
    if (!raw) return { ...DEFAULT_BRAND };
    return {
      primary: normalize(raw.primary) || DEFAULT_BRAND.primary,
      tint: raw.tint === 'auto' ? 'auto' : normalize(raw.tint) || 'auto',
      font: FONTS.some((entry) => entry.name === raw.font) ? raw.font : DEFAULT_BRAND.font,
    };
  } catch {
    return { ...DEFAULT_BRAND };
  }
}

export function saveBrand(brand) {
  localStorage.setItem(KEY, JSON.stringify(brand));
}

export function resolvedTint(brand) {
  return brand.tint === 'auto' ? tintFrom(brand.primary) : brand.tint;
}

export function applyBrand(brand) {
  const primary = normalize(brand.primary) || DEFAULT_BRAND.primary;
  const tint = brand.tint === 'auto' ? tintFrom(primary) : normalize(brand.tint) || tintFrom(primary);
  const root = document.documentElement;
  const [r, g, b] = channels(primary);
  root.style.setProperty('--yellow', primary);
  root.style.setProperty('--yellow-deep', mix(primary, '#000000', 0.18));
  root.style.setProperty('--yellow-soft', tint);
  root.style.setProperty('--yellow-line', mix(primary, '#ffffff', 0.4));
  root.style.setProperty('--on-yellow', luma(primary) > 0.42 ? '#161616' : '#ffffff');
  root.style.setProperty('--on-soft', luma(tint) > 0.55 ? '#161616' : '#ffffff');
  root.style.setProperty('--brand-shadow', `rgba(${r}, ${g}, ${b}, 0.28)`);
  root.style.setProperty('--pig-hue', `${Math.round(hue(primary) - 49)}deg`);
  const choice = fontChoice(brand.font);
  if (choice.google) ensureGoogleFonts([choice]);
  root.style.setProperty('--font', choice.family);
  root.style.setProperty('--display', choice.family);
}
