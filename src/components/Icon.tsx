interface IconProps {
  name: string;
  className?: string;
  size?: number;
  filled?: boolean;
}

export function Icon({ name, className = '', size = 20, filled = false }: IconProps) {
  return (
    <span
      className={`material-symbols-outlined shrink-0 ${className}`}
      style={{
        fontSize: `${size}px`,
        fontVariationSettings: filled ? "'FILL' 1, 'wght' 500, 'GRAD' 0, 'opsz' 24" : "'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24",
      }}
      aria-hidden="true"
    >
      {name}
    </span>
  );
}

export function BrandLogo({ size = 40, glow = false }: { size?: number; glow?: boolean }) {
  const iconSize = Math.round(size * 0.52);
  const radius = Math.round(size * 0.28);
  return (
    <div
      className={`logo-badge flex items-center justify-center shrink-0 ${glow ? 'shadow-[0_0_40px_rgba(25,211,162,0.22)]' : ''}`}
      style={{ width: size, height: size, borderRadius: radius }}
    >
      <Icon name="check_box" size={iconSize} className="text-primary" />
    </div>
  );
}
