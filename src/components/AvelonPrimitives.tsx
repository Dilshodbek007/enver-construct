import { ArrowRight } from 'lucide-react';

export function AvelonMark({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path d="M4 27L16 5L28 27H22.2L16 15.2L9.8 27H4Z" fill="currentColor" />
      <rect x="13" y="22" width="6" height="5" fill="currentColor" />
    </svg>
  );
}

export function EyebrowTag({
  text,
  light = false,
}: {
  text: string;
  light?: boolean;
}) {
  return (
    <div className="inline-flex items-center gap-2.5 mb-4">
      <span className="inline-flex items-center justify-center w-5 h-5 bg-[#FF550D] text-white shrink-0">
        <svg viewBox="0 0 16 16" fill="none" className="w-3 h-3" aria-hidden="true">
          <path d="M3 13V3L13 13V3" stroke="currentColor" strokeWidth="2.2" />
        </svg>
      </span>
      <span
        className={`text-xs font-semibold tracking-[0.06em] uppercase ${
          light ? 'text-[#FF7E47]' : 'text-[#FF550D]'
        }`}
      >
        {text}
      </span>
    </div>
  );
}

interface SplitButtonProps {
  label: string;
  onClick?: () => void;
  href?: string;
  variant?: 'dark' | 'light' | 'orange' | 'ghost-white';
  className?: string;
  type?: 'button' | 'submit';
}

export function SplitButton({
  label,
  onClick,
  href,
  variant = 'dark',
  className = '',
  type = 'button',
}: SplitButtonProps) {
  const styles = {
    dark: 'border-[#0A0D12] text-[#0A0D12] hover:bg-[#0A0D12] hover:text-white',
    light: 'border-white text-white hover:bg-white hover:text-[#081826]',
    orange:
      'border-[#FF550D] bg-[#FF550D] text-white hover:bg-[#E24604] hover:border-[#E24604]',
    'ghost-white':
      'border-white/35 text-white hover:border-[#FF550D] hover:bg-[#FF550D]',
  };

  const dividerStyles = {
    dark: 'border-[#0A0D12]/25 group-hover:border-white/25',
    light: 'border-white/25 group-hover:border-[#081826]/25',
    orange: 'border-white/30',
    'ghost-white': 'border-white/25',
  };

  const content = (
    <>
      <span className="px-5 py-3.5 text-[11px] font-display font-bold uppercase tracking-[0.1em] whitespace-nowrap">
        {label}
      </span>
      <span
        className={`px-3.5 py-3.5 border-l flex items-center justify-center transition-colors ${dividerStyles[variant]}`}
      >
        <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
      </span>
    </>
  );

  const baseClass = `group inline-flex items-stretch border transition-colors duration-200 cursor-pointer select-none ${styles[variant]} ${className}`;

  if (href) {
    return (
      <a href={href} className={baseClass}>
        {content}
      </a>
    );
  }

  return (
    <button type={type} onClick={onClick} className={baseClass}>
      {content}
    </button>
  );
}

export function BlueprintCrosshairs({ dark = true }: { dark?: boolean }) {
  const color = dark ? 'text-white/25' : 'text-[#081826]/20';
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      <span className={`absolute top-5 left-5 font-mono-tech text-sm ${color}`}>+</span>
      <span className={`absolute top-5 right-5 font-mono-tech text-sm ${color}`}>+</span>
      <span className={`absolute bottom-5 left-5 font-mono-tech text-sm ${color}`}>+</span>
      <span className={`absolute bottom-5 right-5 font-mono-tech text-sm ${color}`}>+</span>
    </div>
  );
}

export function FloorStrataBar({
  built,
  total,
  label,
}: {
  built: number;
  total: number;
  label: string;
}) {
  const segments = Math.min(total, 12);
  const filledSegments = Math.round((built / Math.max(total, 1)) * segments);

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between text-[11px] font-mono-tech uppercase tracking-wider">
        <span className="text-[#5A626B]">{label}</span>
        <span className="font-semibold text-[#0A0D12]">
          {built} / {total}
        </span>
      </div>
      <div className="grid gap-1" style={{ gridTemplateColumns: `repeat(${segments}, minmax(0, 1fr))` }}>
        {Array.from({ length: segments }).map((_, idx) => {
          const isBuilt = idx < filledSegments;
          return (
            <div
              key={idx}
              className={`h-2 transition-colors ${
                isBuilt ? 'bg-[#FF550D]' : 'bg-[#E4E7EB]'
              }`}
            />
          );
        })}
      </div>
    </div>
  );
}
