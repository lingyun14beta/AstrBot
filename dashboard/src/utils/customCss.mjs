export const CUSTOM_CSS_STORAGE_KEY = 'astrbot.customCss.v1';
export const CUSTOM_CSS_STYLE_ID = 'astrbot-custom-css';
export const CUSTOM_CSS_MAX_LENGTH = 64 * 1024;

const DEFAULT_PREFERENCES = Object.freeze({
  version: 1,
  enabled: true,
  css: '',
});

export function normalizeCustomCssPreferences(value) {
  if (!value || typeof value !== 'object') {
    return { ...DEFAULT_PREFERENCES };
  }
  return {
    version: 1,
    enabled: value.enabled !== false,
    css: typeof value.css === 'string' ? value.css : '',
  };
}

export function readCustomCssPreferences(storage = globalThis.localStorage) {
  if (!storage) return { ...DEFAULT_PREFERENCES };
  try {
    const raw = storage.getItem(CUSTOM_CSS_STORAGE_KEY);
    if (!raw) return { ...DEFAULT_PREFERENCES };
    return normalizeCustomCssPreferences(JSON.parse(raw));
  } catch {
    return { ...DEFAULT_PREFERENCES };
  }
}

export function saveCustomCssPreferences(preferences, storage = globalThis.localStorage) {
  if (!storage) return false;
  try {
    storage.setItem(
      CUSTOM_CSS_STORAGE_KEY,
      JSON.stringify(normalizeCustomCssPreferences(preferences)),
    );
    return true;
  } catch {
    return false;
  }
}

export function isCustomCssSafeMode(locationLike = globalThis.location) {
  if (!locationLike) return false;
  const hash = locationLike.hash || '';
  const hashQueryIndex = hash.indexOf('?');
  const hashQuery = hashQueryIndex >= 0 ? hash.slice(hashQueryIndex + 1) : '';
  try {
    if (new URLSearchParams(locationLike.search || '').get('safe') === '1') {
      return true;
    }
    return new URLSearchParams(hashQuery).get('safe') === '1';
  } catch {
    return false;
  }
}

export function applyCustomCss(preferences, options = {}) {
  const documentRef = options.document ?? globalThis.document;
  if (!documentRef?.head) return;

  const normalized = normalizeCustomCssPreferences(preferences);
  let style = documentRef.getElementById(CUSTOM_CSS_STYLE_ID);
  if (!style) {
    style = documentRef.createElement('style');
    style.id = CUSTOM_CSS_STYLE_ID;
    documentRef.head.appendChild(style);
  }

  const shouldApply =
    !options.safeMode &&
    normalized.enabled &&
    normalized.css.length <= CUSTOM_CSS_MAX_LENGTH;
  style.textContent = shouldApply ? normalized.css : '';
}
