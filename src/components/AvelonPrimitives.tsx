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
      <path d="M7 2H32L27 10H2ZM7 12H28L23 20H2ZM7 22H32L27 30H2Z" fill="currentColor" />
    </svg>
  );
}

export function EyebrowTag({ text }: { text: string }) {
  return <div className="kicker">{text}</div>;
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
