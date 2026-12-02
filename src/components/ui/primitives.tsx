import { useId, type ComponentPropsWithRef, type HTMLAttributes, type ReactNode } from 'react';
import { Star } from 'lucide-react';
import type { LawBranch, Stars } from '../../types/game';
import { BRANCH_THEME } from '../../ui/theme';
import { cx } from '../../ui/format';
import { useAudio } from '../../hooks/useAudio';

// ---------------------------------------------------------------------------
// Button
// ---------------------------------------------------------------------------

export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger' | 'success';

const VARIANT_CLASSES: Readonly<Record<ButtonVariant, string>> = {
  primary: 'bg-inst text-white border-inst hover:bg-[#162c49]',
  secondary: 'bg-card text-ink border-line hover:bg-surface',
  ghost: 'bg-transparent text-inst border-transparent hover:bg-surface',
  danger: 'bg-bad text-white border-bad hover:bg-[#912018]',
  success: 'bg-ok text-white border-ok hover:bg-[#0f5434]',
};

const SIZE_CLASSES = {
  sm: 'min-h-9 px-3 py-1.5 text-sm',
  md: 'min-h-11 px-4 py-2 text-sm',
  lg: 'min-h-12 px-5 py-3 text-base',
} as const;

interface ButtonProps extends ComponentPropsWithRef<'button'> {
  readonly variant?: ButtonVariant;
  readonly size?: keyof typeof SIZE_CLASSES;
  readonly icon?: ReactNode;
}

export function Button({ variant = 'primary', size = 'md', icon, className, children, type = 'button', ...rest }: ButtonProps) {
  return (
    <button
      type={type}
      className={cx(
        'inline-flex cursor-pointer items-center justify-center gap-2 rounded-lg border font-semibold motion-safe:transition-colors',
        'disabled:cursor-not-allowed disabled:opacity-55',
        VARIANT_CLASSES[variant],
        SIZE_CLASSES[size],
        className,
      )}
      {...rest}
    >
      {icon}
      {children}
    </button>
  );
}

// ---------------------------------------------------------------------------
// Card
// ---------------------------------------------------------------------------

export function Card({ className, ...rest }: HTMLAttributes<HTMLElement>) {
  return <section className={cx('rounded-2xl border border-line bg-card p-4 shadow-card sm:p-5', className)} {...rest} />;
}

// ---------------------------------------------------------------------------
// Estrellas
// ---------------------------------------------------------------------------

export function StarRating({ stars, size = 'sm' }: { readonly stars: Stars; readonly size?: 'sm' | 'lg' }) {
  const iconSize = size === 'lg' ? 'h-10 w-10' : 'h-4 w-4';
  return (
    <span role="img" aria-label={`${stars} de 3 estrellas`} className="inline-flex items-center gap-0.5">
      {[0, 1, 2].map((i) => (
        <Star
          key={i}
          aria-hidden="true"
          className={cx(iconSize, i < stars ? 'fill-[#D99A00] text-gold' : 'text-[#8794A6]')}
        />
      ))}
    </span>
  );
}

// ---------------------------------------------------------------------------
// Insignias
// ---------------------------------------------------------------------------

export function BranchBadge({ branch }: { readonly branch: LawBranch }) {
  const theme = BRANCH_THEME[branch];
  return (
    <span className={cx('inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold', theme.soft, theme.text)}>
      {theme.label}
    </span>
  );
}

export function FirstMidtermBadge() {
  return (
    <span className="inline-flex items-center gap-1 rounded-full bg-parcial-soft px-2.5 py-0.5 text-xs font-semibold text-parcial">
      <Star aria-hidden="true" className="h-3.5 w-3.5 fill-current" />
      Primer Parcial
    </span>
  );
}

export function LegalRefPill({ children }: { readonly children: ReactNode }) {
  return (
    <span className="inline-block rounded-md border border-line bg-surface px-2 py-1 font-mono text-xs text-ink">
      {children}
    </span>
  );
}

// ---------------------------------------------------------------------------
// Switch accesible
// ---------------------------------------------------------------------------

interface SwitchProps {
  readonly checked: boolean;
  readonly onChange: (next: boolean) => void;
  readonly label: string;
  readonly description?: string;
}

export function Switch({ checked, onChange, label, description }: SwitchProps) {
  const id = useId();
  const { playClick } = useAudio();
  const descriptionId = `${id}-desc`;
  return (
    <div className="flex items-start gap-3">
      <button
        id={id}
        type="button"
        role="switch"
        aria-checked={checked}
        aria-label={label}
        aria-describedby={description ? descriptionId : undefined}
        onClick={() => {
          onChange(!checked);
          playClick();
        }}
        className={cx(
          'relative mt-0.5 inline-flex h-7 w-12 shrink-0 cursor-pointer items-center rounded-full border-2 motion-safe:transition-colors',
          checked ? 'border-parcial bg-parcial' : 'border-[#64748B] bg-surface',
        )}
      >
        <span
          aria-hidden="true"
          className={cx(
            'inline-block h-5 w-5 rounded-full bg-white shadow motion-safe:transition-transform',
            checked ? 'translate-x-5' : 'translate-x-0.5',
          )}
        />
      </button>
      <div>
        <label htmlFor={id} className="font-semibold text-ink">
          {label}
        </label>
        {description && (
          <p id={descriptionId} className="text-sm text-muted">
            {description}
          </p>
        )}
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Selector de unidad (grupo de botones con aria-pressed)
// ---------------------------------------------------------------------------

interface SegmentedProps<T extends string> {
  readonly label: string;
  readonly options: readonly { readonly value: T; readonly label: string }[];
  readonly value: T;
  readonly onChange: (value: T) => void;
}

export function Segmented<T extends string>({ label, options, value, onChange }: SegmentedProps<T>) {
  const { playClick } = useAudio();
  return (
    <div role="group" aria-label={label} className="flex flex-wrap gap-1.5">
      {options.map((option) => (
        <button
          key={option.value}
          type="button"
          aria-pressed={option.value === value}
          onClick={() => {
            playClick();
            onChange(option.value);
          }}
          className={cx(
            'min-h-9 cursor-pointer rounded-lg border px-3 py-1.5 text-sm font-semibold motion-safe:transition-colors',
            option.value === value ? 'border-inst bg-inst text-white' : 'border-line bg-card text-ink hover:bg-surface',
          )}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}
