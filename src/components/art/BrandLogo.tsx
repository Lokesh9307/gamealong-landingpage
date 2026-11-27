interface BrandLogoProps {
  size?: number;
  showWordmark?: boolean;
  className?: string;
}

export function BrandLogo({ size = 34, showWordmark = true, className }: BrandLogoProps) {
  return (
    <span
      className={className}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '0.625rem',
      }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/assets/gamealong-logo.png"
        alt=""
        width={size}
        height={size}
        aria-hidden="true"
        style={{
          width: size,
          height: size,
          objectFit: 'contain',
          borderRadius: Math.round(size * 0.22),
        }}
      />

      {showWordmark ? (
        <span
          style={{
            fontFamily: 'var(--font-display)',
            fontWeight: 700,
            fontSize: Math.round(size * 0.68),
            letterSpacing: '-0.03em',
            lineHeight: 1,
            color: 'var(--ga-cream)',
          }}
        >
          Game<span style={{ color: 'var(--ga-coral)' }}>Along</span>
        </span>
      ) : null}
    </span>
  );
}
