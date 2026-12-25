const DEFAULT_PUBLIC_BASE = 'https://flitzfa.github.io/tarjetas/';

export function getCardShareUrl(slug: string): string {
  if (typeof window !== 'undefined' && window.location?.origin && window.location.origin !== 'null') {
    const url = new URL(window.location.href);
    url.search = '';
    url.hash = '';
    url.searchParams.set('c', slug);
    return url.toString();
  }
  return `${DEFAULT_PUBLIC_BASE}?c=${encodeURIComponent(slug)}`;
}

export function getCurrentCardSlug(): string | null {
  if (typeof window === 'undefined') return null;
  const params = new URLSearchParams(window.location.search);
  const slug = params.get('c')?.trim();
  return slug ? slug.toLowerCase() : null;
}

export function navigateToCard(slug: string | null): void {
  if (typeof window === 'undefined') return;
  const url = new URL(window.location.href);
  url.hash = '';
  if (slug) {
    url.searchParams.set('c', slug);
  } else {
    url.searchParams.delete('c');
  }
  window.history.pushState({}, '', url.toString());
  window.dispatchEvent(new PopStateEvent('popstate'));
  window.scrollTo({ top: 0, behavior: 'auto' });
}
