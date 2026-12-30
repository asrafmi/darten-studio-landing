import type { ComponentProps } from 'react';
import { PixelIcon } from './PixelIcon';

const VARIANTS = {
  coral: ['bg-coral', 'bg-white text-ink'],
  white: ['bg-white', 'bg-ink text-white'],
  paper: ['bg-paper', 'bg-ink text-white'],
};

type Props = ComponentProps<'a'> & { variant?: keyof typeof VARIANTS; external?: boolean };

export function PillButton({ variant = 'coral', external, children, ...props }: Props) {
  const [button, cap] = VARIANTS[variant];
  return (
    <a
      {...(external && { target: '_blank', rel: 'noopener noreferrer' })}
      {...props}
      className={`btn box-border inline-flex min-h-[60px] items-center gap-[14px] rounded-full py-[6px] pr-[26px] pl-[6px] font-display text-[18px] font-semibold tracking-[-0.02em] text-ink no-underline hover:text-ink ${button}`}
    >
      <span className={`cap flex h-12 w-[52px] items-center justify-center rounded-full ${cap}`}>
        <PixelIcon name="arrow" />
      </span>
      {children}
    </a>
  );
}
