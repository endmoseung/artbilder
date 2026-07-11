import { Slot } from '@radix-ui/react-slot'
import { cva, type VariantProps } from 'class-variance-authority'
import * as React from 'react'
import { cn } from '../../lib/utils'

const buttonVariants = cva(
  [
    'inline-flex shrink-0 cursor-pointer select-none items-center justify-center gap-2 whitespace-nowrap border font-[780] tracking-[0] outline-none',
    'transition-[background-color,border-color,color,box-shadow,transform,opacity] duration-150 ease-out',
    'focus-visible:ring-2 focus-visible:ring-[var(--ab-focus)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--ab-focus-offset)]',
    'active:translate-y-px disabled:pointer-events-none disabled:opacity-45 disabled:saturate-75',
  ],
  {
    variants: {
      variant: {
        primaryInk:
          'border-[var(--ab-button-primary-border)] bg-[var(--ab-button-primary)] text-[var(--ab-button-primary-fg)] shadow-[var(--ab-shadow-button-dark)] hover:bg-[var(--ab-button-primary-hover)] hover:shadow-[var(--ab-shadow-button-dark-hover)] active:bg-[var(--ab-button-primary-active)] active:shadow-[var(--ab-shadow-button-dark-active)]',
        softEditorial:
          'border-[var(--ab-button-soft-border)] bg-[var(--ab-button-soft)] text-[var(--ab-ink)] shadow-[var(--ab-shadow-button-soft)] hover:border-[var(--ab-button-soft-hover-border)] hover:bg-[var(--ab-button-soft-hover)] active:bg-[var(--ab-button-soft-active)]',
        outlineFilter:
          'border-[var(--ab-line)] bg-transparent text-[var(--ab-muted)] shadow-[var(--ab-shadow-button-hairline)] hover:border-[var(--ab-ink)] hover:bg-[var(--ab-button-filter-hover)] hover:text-[var(--ab-ink)] active:bg-[var(--ab-button-filter-active)]',
        ghost:
          'border-transparent bg-transparent text-[var(--ab-muted)] hover:bg-[var(--ab-button-ghost-hover)] hover:text-[var(--ab-ink)] active:bg-[var(--ab-button-ghost-active)]',
        icon:
          'border-transparent bg-transparent text-[var(--ab-ink)] hover:bg-[var(--ab-button-ghost-hover)] active:bg-[var(--ab-button-ghost-active)]',
        choice:
          'border-[var(--ab-line)] bg-[var(--ab-button-choice)] text-[var(--ab-ink)] shadow-[var(--ab-shadow-button-soft)] hover:border-[var(--ab-choice-hover-border)] hover:bg-[var(--ab-button-choice-hover)] active:bg-[var(--ab-button-choice-active)] [&_[data-button-indicator]]:border-current [&_[data-button-secondary]]:text-[var(--ab-button-choice-secondary-fg)]',
        selectedChoice:
          'border-[var(--ab-button-selected-border)] bg-[var(--ab-button-selected)] text-[var(--ab-button-selected-fg)] shadow-[var(--ab-shadow-button-selected)] hover:bg-[var(--ab-button-selected-hover)] active:bg-[var(--ab-button-selected-active)] [&_[data-button-indicator]]:border-[var(--ab-button-selected-indicator)] [&_[data-button-indicator]]:bg-[var(--ab-button-selected-indicator)] [&_[data-button-secondary]]:text-[var(--ab-button-selected-secondary-fg)]',
        runwayCard:
          'border-[var(--ab-line)] bg-transparent text-[var(--ab-ink)] hover:border-[var(--ab-button-runway-hover-border)] hover:shadow-[var(--ab-shadow-runway-hover)] active:shadow-[var(--ab-shadow-runway-active)]',
        selectedRunwayCard:
          'border-[var(--ab-button-runway-selected)] bg-transparent text-[var(--ab-ink)] shadow-[var(--ab-shadow-runway-selected)] hover:border-[var(--ab-button-runway-selected)] active:shadow-[var(--ab-shadow-runway-active)]',
      },
      size: {
        default: 'h-12 rounded-[var(--ab-radius-button)] px-5 text-sm',
        sm: 'h-9 rounded-[var(--ab-radius-small)] px-3 text-xs',
        mobileCta: 'h-[58px] rounded-[var(--ab-radius-button)] px-5 text-[15px]',
        desktopCta: 'h-[54px] rounded-[var(--ab-radius-button)] px-5 text-[14px]',
        choice: 'min-h-[52px] w-full rounded-[var(--ab-radius-choice)] px-3.5 py-2.5 text-left text-[15px]',
        rail: 'min-h-[34px] rounded-[var(--ab-radius-small)] px-2.5 py-1 text-[12px]',
        sheet: 'h-7 w-full rounded-[var(--ab-radius-small)] px-2 text-[12px]',
        launcher: 'min-h-12 rounded-[var(--ab-radius-button)] px-4 text-[14px]',
        runway: 'h-full w-full rounded-none p-0 text-left',
        icon: 'size-11 rounded-[var(--ab-radius-small)] p-0',
      },
    },
    defaultVariants: {
      size: 'default',
      variant: 'primaryInk',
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
