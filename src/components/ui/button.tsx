import { Slot } from '@radix-ui/react-slot'
import { cva, type VariantProps } from 'class-variance-authority'
import * as React from 'react'
import { cn } from '../../lib/utils'

const buttonVariants = cva(
  [
    'inline-flex shrink-0 cursor-pointer select-none items-center justify-center gap-2 whitespace-nowrap border font-[var(--type-label-weight)] tracking-[0] outline-none',
    'transition-[background-color,border-color,color,box-shadow,transform,opacity] duration-150 ease-out',
    'focus-visible:ring-2 focus-visible:ring-[var(--color-focus)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--color-canvas-0)]',
    'active:translate-y-px disabled:pointer-events-none disabled:opacity-45 disabled:saturate-75',
  ],
  {
    variants: {
      variant: {
        primary:
          'border-[var(--color-ink-900)] bg-[var(--color-ink-900)] text-[var(--color-ink-0)] shadow-none hover:bg-[var(--color-ink-800)] active:bg-[var(--color-ink-900)]',
        secondary:
          'border-[var(--color-canvas-4)] bg-[var(--color-canvas-2)] text-[var(--color-ink-900)] shadow-none hover:border-[var(--color-ink-900)] hover:bg-[var(--color-canvas-3)] active:bg-[var(--color-canvas-4)]',
        outline:
          'border-[var(--color-canvas-3)] bg-transparent text-[var(--color-ink-600)] shadow-none hover:border-[var(--color-ink-900)] hover:bg-[var(--color-canvas-0)] hover:text-[var(--color-ink-900)] active:bg-[var(--color-canvas-2)]',
        ghost:
          'border-transparent bg-transparent text-[var(--color-ink-600)] shadow-none hover:bg-[var(--color-canvas-2)] hover:text-[var(--color-ink-900)] active:bg-[var(--color-canvas-3)]',
        choice:
          'border-[var(--color-canvas-3)] bg-[var(--color-canvas-0)] text-[var(--color-ink-900)] shadow-none hover:border-[var(--color-canvas-4)] hover:bg-[var(--color-canvas-1)] active:bg-[var(--color-canvas-2)] [&_[data-button-indicator]]:border-current [&_[data-button-secondary]]:text-[var(--color-ink-600)]',
        selected:
          'border-[var(--color-accent-700)] bg-[var(--color-accent-700)] text-[var(--color-ink-0)] shadow-[var(--shadow-selected)] hover:bg-[var(--color-accent-600)] active:bg-[var(--color-accent-900)] [&_[data-button-indicator]]:border-[var(--color-ink-0)] [&_[data-button-indicator]]:bg-[var(--color-ink-0)] [&_[data-button-secondary]]:text-[var(--color-accent-200)]',
        runway:
          'border-[var(--color-canvas-3)] bg-[var(--color-canvas-2)] text-[var(--color-ink-900)] shadow-none hover:border-[var(--color-accent-600)] active:border-[var(--color-accent-700)]',
        runwaySelected:
          'border-[var(--color-accent-700)] bg-[var(--color-canvas-2)] text-[var(--color-ink-900)] shadow-[var(--shadow-selected)] hover:border-[var(--color-accent-700)] active:border-[var(--color-accent-900)]',
      },
      size: {
        default: 'h-[var(--control-md)] rounded-[var(--radius-2)] px-[var(--space-5)] text-[var(--type-body-size)]',
        mobileCta: 'h-[var(--control-lg)] rounded-[var(--radius-2)] px-[var(--space-5)] text-[var(--type-body-size)]',
        desktopCta: 'h-[var(--control-lg)] rounded-[var(--radius-2)] px-[var(--space-5)] text-[var(--type-body-size)]',
        choice: 'min-h-[var(--control-md)] w-full rounded-[var(--radius-2)] px-[var(--space-3)] py-[var(--space-2)] text-left text-[var(--type-body-size)]',
        rail: 'min-h-[var(--control-compact)] rounded-[var(--radius-1)] px-[var(--space-2)] py-[var(--space-1)] text-[var(--type-label-size)]',
        sheet: 'h-[var(--control-compact)] w-full rounded-[var(--radius-1)] px-[var(--space-2)] text-[var(--type-label-size)]',
        launcher: 'min-h-[var(--control-md)] rounded-[var(--radius-2)] px-[var(--space-4)] text-[var(--type-body-size)]',
        runway: 'h-full w-full rounded-none p-0 text-left',
      },
    },
    defaultVariants: {
      size: 'default',
      variant: 'primary',
    },
  },
)

export type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> &
  VariantProps<typeof buttonVariants> & {
    readonly asChild?: boolean
  }

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ asChild = false, className, size, type = 'button', variant, ...props }, ref) => {
    const Comp = asChild ? Slot : 'button'

    return <Comp className={cn(buttonVariants({ size, variant }), className)} ref={ref} type={asChild ? undefined : type} {...props} />
  },
)

Button.displayName = 'Button'
