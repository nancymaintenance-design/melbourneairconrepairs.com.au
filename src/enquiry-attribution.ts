// Capture only source labels into the current tab. Sending an enquiry remains the only network action.
export const getLeadAttributionHeaders: () => Record<string, string> = (() => {
  if (typeof window === 'undefined' || typeof document === 'undefined'
      || typeof navigator === 'undefined' || !window.location) return () => ({});
  if (('globalPrivacyControl' in navigator && navigator.globalPrivacyControl === true)
      || navigator.doNotTrack === '1') return () => ({});

  const key = 'enquiry-source-v1';
  const sanitise = (value: unknown) => {
    if (typeof value !== 'string' || !/^[a-z0-9][a-z0-9_.-]{0,69}$/i.test(value) || /\d{7}/.test(value)) return '';
    return value.toLowerCase().replace(/^www\./, '').replace(/\./g, '-');
  };
  const params = new URLSearchParams(window.location.search);
  let referrer = '';
  try {
    const external = new URL(document.referrer);
    const own = window.location.hostname.replace(/^www\./i, '');
    if (/^https?:$/.test(external.protocol) && external.hostname.replace(/^www\./i, '') !== own) {
      referrer = external.hostname;
    }
  } catch { /* The browser may not supply a referrer. */ }

  const source = sanitise(params.get('utm_source')) || sanitise(referrer);
  const normalised = ['chatgpt-com', 'chat-openai-com', 'chatgpt'].includes(source) ? 'chatgpt' : source;
  const medium = sanitise(params.get('utm_medium')) || (referrer ? 'referral' : 'unknown');
  const now = Date.now();
  let attribution = normalised ? { source: normalised, medium, at: now } : null;
  try {
    if (attribution) window.sessionStorage.setItem(key, JSON.stringify(attribution));
    else {
      const saved = JSON.parse(window.sessionStorage.getItem(key) || 'null');
      if (saved && typeof saved.at === 'number' && saved.at <= now && now - saved.at < 30 * 60 * 1000
          && sanitise(saved.source) && sanitise(saved.medium)) {
        attribution = { source: sanitise(saved.source), medium: sanitise(saved.medium), at: saved.at };
      }
    }
  } catch { /* Keep the current page's attribution if storage is unavailable. */ }
  return (): Record<string, string> => attribution ? { 'x-enquiry-source': attribution.source, 'x-enquiry-medium': attribution.medium } : {};
})();
