/**
 * Smoothly scrolls to a target element ID (or top of page when targetId is '#')
 * with an ease-in-out cubic animation and sticky header offset.
 */
export function smoothScrollTo(target: string, duration = 680): void {
  if (typeof window === 'undefined') return;

  const headerOffset = 68;
  const startY = window.scrollY;
  let targetY = 0;

  if (target === 'top') {
    targetY = 0;
  } else if (!target || target === '#') {
    if (window.location.pathname !== '/') {
      window.location.href = '/';
      return;
    }
    targetY = 0;
  } else {
    const cleanId = target.replace(/^#/, '');
    const el = document.getElementById(cleanId);
    if (!el) {
      if (window.location.pathname !== '/') {
        window.location.href = `/#${cleanId}`;
      }
      return;
    }
    const rect = el.getBoundingClientRect();
    targetY = Math.max(0, rect.top + window.scrollY - headerOffset);
  }

  const distance = targetY - startY;
  if (Math.abs(distance) < 2) return;

  let startTime: number | null = null;

  const easeInOutCubic = (t: number): number =>
    t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

  const step = (timestamp: number) => {
    if (startTime === null) startTime = timestamp;
    const elapsed = timestamp - startTime;
    const progress = Math.min(1, elapsed / duration);
    const eased = easeInOutCubic(progress);

    window.scrollTo(0, startY + distance * eased);

    if (progress < 1) {
      window.requestAnimationFrame(step);
    }
  };

  window.requestAnimationFrame(step);
}
