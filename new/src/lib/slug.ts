export function slugify(value: string): string {
  const normalized: string = value
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
  return normalized.replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');
}
