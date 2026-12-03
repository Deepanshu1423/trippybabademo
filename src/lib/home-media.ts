import assignments from '@/config/home-media.json';

/** Each homepage placement has its own photograph, including filtered collections. */
export function homePhoto(key: string, fallback?: string) {
  const source = (assignments as Record<string, string>)[key];
  if (!source && fallback) return fallback;
  if (!source) throw new Error(`Missing homepage photograph: ${key}`);
  return source;
}
