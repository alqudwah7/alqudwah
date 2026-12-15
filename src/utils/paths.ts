export function normalizeBaseUrl(rawBase?: string): string {
  const trimmed = (rawBase ?? '/').trim();
  if (!trimmed || trimmed === '/') return '/';
  const withLeading = trimmed.startsWith('/') ? trimmed : `/${trimmed}`;
  return withLeading.endsWith('/') ? withLeading : `${withLeading}/`;
}

function getRuntimeBase(explicitBase?: string): string {
  if (explicitBase !== undefined) {
    return normalizeBaseUrl(explicitBase);
  }
  const viteBase = (import.meta as unknown as { env?: { BASE_URL?: string } }).env?.BASE_URL;
  return normalizeBaseUrl(viteBase ?? '/');
}

export function withBase(assetPath: string, explicitBase?: string): string {
  if (!assetPath) return assetPath;
  if (
    assetPath.startsWith('http://') ||
    assetPath.startsWith('https://') ||
    assetPath.startsWith('data:') ||
    assetPath.startsWith('blob:')
  ) {
    return assetPath;
  }
  const base = getRuntimeBase(explicitBase);
  const cleanAsset = assetPath.replace(/^\/+/, '');
  if (base === '/') {
    return `/${cleanAsset}`;
  }
  const baseNoLeading = base.replace(/^\/+/, '');
  if (cleanAsset.startsWith(baseNoLeading)) {
    return `/${cleanAsset}`;
  }
  return `${base}${cleanAsset}`;
}

export function stripBase(pathname: string, explicitBase?: string): string {
  const base = getRuntimeBase(explicitBase);
  const normalizedPath = pathname || '/';
  if (base === '/') {
    return normalizedPath.replace(/\/+$/, '') || '/';
  }
  const prefixNoTrailing = base.replace(/\/+$/, '');
  if (normalizedPath === prefixNoTrailing || normalizedPath === base) {
    return '/';
  }
  if (normalizedPath.startsWith(base)) {
    const rest = `/${normalizedPath.slice(base.length)}`;
    return rest.replace(/\/+$/, '') || '/';
  }
  return normalizedPath.replace(/\/+$/, '') || '/';
}

export function toAppHref(routePath: string, explicitBase?: string): string {
  const base = getRuntimeBase(explicitBase);
  if (base === '/') {
    return routePath.startsWith('/') ? routePath : `/${routePath}`;
  }
  if (routePath === '/' || routePath === '') {
    return base;
  }
  const cleanRoute = routePath.replace(/^\/+/, '');
  return `${base}${cleanRoute}`;
}
