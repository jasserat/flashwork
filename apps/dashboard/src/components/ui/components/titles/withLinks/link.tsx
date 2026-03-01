import cn from 'classnames'
import Link from 'next/link'
import { ITitleLink } from './interfaces'
import { ArrowIcon } from '@/assets/icons/components/arrow'

export const TitleLink = ({
  href,
  label,
  linkClassName,
  iconClassName,
  has_icon,
  is_selected = false,
  ...liProps
}: ITitleLink) => {
  return (
    <li
      {...liProps}
      className={cn('flex items-center gap-2', liProps.className)}
    >
      <Link
        data-selected={is_selected}
        className={cn(
          'B-M font-bold text-grey-scale-900',
          '[&[data-selected="true"]]:text-primary-500',
          '[&[data-selected="true"]]:pointer-events-none',
          linkClassName
        )}
        href={href}
      >
        {label}
      </Link>
      {has_icon ? (
        <ArrowIcon
          className={cn(
            'size-4 fill-grey-scale-900',
            '-rotate-90',
            iconClassName
          )}
        />
      ) : null}
    </li>
  )
}
