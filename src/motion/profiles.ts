export type MotionProfile = 'full' | 'reduced-depth' | 'minimal' | 'static';

export const MOTION_QUERIES = {
  desktop: '(min-width: 1024px) and (prefers-reduced-motion: no-preference)',
  tablet: '(min-width: 768px) and (max-width: 1023px) and (prefers-reduced-motion: no-preference)',
  mobile: '(max-width: 767px) and (prefers-reduced-motion: no-preference)',
  reduced: '(prefers-reduced-motion: reduce)',
} as const;

export function getMotionProfile(viewportWidth: number, reducedMotion: boolean): MotionProfile {
  if (reducedMotion) return 'static';
  if (viewportWidth >= 1024) return 'full';
  if (viewportWidth >= 768) return 'reduced-depth';
  return 'minimal';
}

export function parallaxScaleForProfile(profile: MotionProfile): number {
  switch (profile) {
    case 'full':
      return 1;
    case 'reduced-depth':
      return 0.5;
    case 'minimal':
      return 0.2;
    case 'static':
      return 0;
  }
}
