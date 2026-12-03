export function resolveAssetUrl(assetPath: string): string {
  if (!assetPath) return assetPath;
  if (/^(https?:|data:|blob:)/i.test(assetPath)) {
    return assetPath;
  }

  const cleanRelative = assetPath.replace(/^\/+/, '');
  const metaEnv = (
    import.meta as unknown as { env?: { BASE_URL?: string } }
  )?.env;
  const rawBase = metaEnv?.BASE_URL ?? './';
  const normalizedBase = rawBase.endsWith('/') ? rawBase : `${rawBase}/`;
  return `${normalizedBase}${cleanRelative}`;
}
