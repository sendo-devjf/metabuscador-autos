export function sanitizarEnlace(link: string | null | undefined): string {
  if (!link || typeof link !== 'string') return '#';
  const trimmed = link.trim();
  if (trimmed.startsWith('http://') || trimmed.startsWith('https://')) {
    return trimmed;
  }
  return '#';
}
