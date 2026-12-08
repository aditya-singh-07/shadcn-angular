const LOADED = new Set<string>();

/** Append a Google Fonts stylesheet once per href. */
export function loadGoogleFont(href?: string): void {
  if (!href || LOADED.has(href) || typeof document === 'undefined') return;

  const link = document.createElement('link');
  link.rel = 'stylesheet';
  link.href = href;
  link.dataset['generatorFont'] = 'true';
  document.head.appendChild(link);
  LOADED.add(href);
}
