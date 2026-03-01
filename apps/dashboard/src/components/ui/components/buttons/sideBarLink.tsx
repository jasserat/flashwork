import cn from 'classnames'

interface ISideBardLinkButton
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode
  selected?: boolean
  onSelectedClassName?: string
}
export const SideBardLinkButton = ({
  children,
  selected = false,
  onSelectedClassName,
  ...props
}: ISideBardLinkButton) => {
  return (
    <button
      {...props}
      className={cn(
        'px-5 py-4',
        'flex items-center gap-[10px]',
        'rounded-[10px]',
        'w-full',
        'B-L text-grey-scale-500',
        'transition-all duration-200',
        'hover:shadow-[0_10px_30px_0px] hover:shadow-primary-500/20',
        'hover:bg-primary-500',
        'hover:text-white',
        '[&:hover>svg]:stroke-white',
        props.className,
        {
          '[&>svg]:stroke-white': selected,
          'bg-primary-500 text-white': selected,
          'shadow-[0_10px_30px_0px] shadow-primary-500/20': selected,
          'pointer-events-none': selected,
          [onSelectedClassName || '']: selected,
        }
      )}
    >
      {children}
    </button>
  )
}
