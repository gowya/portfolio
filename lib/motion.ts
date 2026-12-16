// True when the visitor asked their system to limit animations
export const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches
