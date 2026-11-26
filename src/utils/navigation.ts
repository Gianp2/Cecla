/**
 * Scrolls smoothly so the target section's top boundary sits flush beneath
 * the sticky header, preventing any sliver of the previous section from
 * remaining visible while the section's own top padding frames its heading.
 */
export function scrollToSection(selector: string): void {
  const target = document.querySelector(selector);
  if (!(target instanceof HTMLElement)) return;

  const prefersReducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const behavior: ScrollBehavior = prefersReducedMotion ? 'auto' : 'smooth';

  if (selector === '#inicio') {
    window.scrollTo({ top: 0, behavior });
    return;
  }

  const headerEl = document.querySelector('header');
  const headerHeight = headerEl ? headerEl.getBoundingClientRect().height : 56;
  const targetTop = window.scrollY + target.getBoundingClientRect().top;
  const destinationY = Math.max(0, Math.ceil(targetTop - headerHeight));

  window.scrollTo({
    top: destinationY,
    behavior,
  });
}
