import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

/**
 * Registers scroll-triggered entrance animations while respecting reduced-motion
 * preferences and avoiding elements remaining stuck hidden before or after reveal.
 */
export function setupScrollReveal(scopeEl, buildAnimations) {
  if (!scopeEl || window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
    return () => {}
  }

  const ctx = gsap.context(() => {
    const reveal = (targets, { trigger, x = 0, y = 24, duration = 0.55, stagger = 0.08 } = {}) => {
      const list = Array.isArray(targets) ? targets.filter(Boolean) : targets
      if (!list || (Array.isArray(list) && list.length === 0)) return

      gsap.from(list, {
        scrollTrigger: {
          trigger: trigger || (Array.isArray(list) ? list[0] : list),
          start: 'top 92%',
          once: true,
        },
        opacity: 0,
        x,
        y,
        duration,
        stagger,
        ease: 'power3.out',
        clearProps: 'opacity,transform',
      })
    }

    buildAnimations(reveal)
  }, scopeEl)

  return () => ctx.revert()
}
