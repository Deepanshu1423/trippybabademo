import assignments from '@/data/home-media.json';

/** Each homepage placement has its own photograph, including filtered collections. */
export function homePhoto(key: string) {
  const source = (assignments as Record<string, string>)[key];
  if (!source) throw new Error(`Missing homepage photograph: ${key}`);
  return source;
}
