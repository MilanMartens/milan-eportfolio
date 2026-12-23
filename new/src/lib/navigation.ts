export type Page = 'home' | 'over' | 'projecten' | 'contact';

export function pageHref(current: Page, destination: Page): string {
  const prefix: string = current === 'home' ? './' : '../';
  return destination === 'home' ? prefix : `${prefix}${destination}/`;
}
