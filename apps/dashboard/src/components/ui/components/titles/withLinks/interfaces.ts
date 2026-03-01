import { ReactNode } from 'react'

export interface ITitleLink extends React.LiHTMLAttributes<HTMLLIElement> {
  href: string
  label: string
  has_icon?: boolean
  is_selected?: boolean
  linkClassName?: string
  iconClassName?: string
}

export interface ITitleWithLinks {
  title: string
  links: Omit<ITitleLink, 'has_icon' | 'is_selected'>[]
  titleClassName?: string
  containerClassName?: string
  linksContainerClassName?: string
  btn_1?: string
  btn_1_icon?: ReactNode
  btn_1_fn?: () => void
  btn_2?: string
  btn_2_icon?: ReactNode
  btn_2_fn?: () => void
  selectedValues?: Record<string, boolean>
}
