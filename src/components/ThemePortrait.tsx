import { DEVELOPER_PROFILE, type PolarityTheme } from '../data/portfolioData';

interface ThemePortraitProps {
  polarity: PolarityTheme;
  alt: string;
  className?: string;
}

/**
 * Renders both the dark-suit and light-suit portraits stacked in alignment and
 * smoothly crossfades between them as the active polarity changes.
 */
export function ThemePortrait({ polarity, alt, className = '' }: ThemePortraitProps) {
  const isDark = polarity === 'noir';

  return (
    <div className={`theme-portrait-stack ${className}`}>
      <img
        src={DEVELOPER_PROFILE.avatarNoirUrl}
        alt={isDark ? alt : ''}
        aria-hidden={!isDark}
        className={`portrait-layer portrait-layer-noir ${isDark ? 'is-visible' : ''}`}
      />
      <img
        src={DEVELOPER_PROFILE.avatarLightUrl}
        alt={!isDark ? alt : ''}
        aria-hidden={isDark}
        className={`portrait-layer portrait-layer-light ${!isDark ? 'is-visible' : ''}`}
      />
    </div>
  );
}
