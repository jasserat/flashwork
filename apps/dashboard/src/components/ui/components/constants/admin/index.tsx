'use client'

import CalendarIcon from '@/assets/icons/CalendarIcon'
import { ChatIcon } from '@/assets/icons/components/chat'
import LogoIcon from '@/assets/icons/components/logo'
import { SettingsIcon } from '@/assets/icons/components/settings'
import { UserFilledIcon, UsersIcon } from '@/assets/icons/components/user'
import { WorkIcon } from '@/assets/icons/components/work'
import { useAuthStore } from '@/zustand/auth'
import cn from 'classnames'
import { ISideBar } from '../../sidebar'
import Image from 'next/image'
import Logo from '@/assets/images/logo.png'

export const ADMIN_LINKS: ISideBar['links'] = [
  {
    href: '/',
    label: 'Employés',
    Icon: UserFilledIcon,
  },
  {
    href: '/responsable',
    label: 'Responsables',
    Icon: UsersIcon,
  },
  {
    href: '/entreprises',
    label: 'Entreprises',
    Icon: WorkIcon,
  },
  {
    href: '/drag_et_drop',
    label: 'Drag et drop',
    Icon: UsersIcon,
  },
  {
    href: '/actualites',
    label: 'Actualités',
    Icon: ChatIcon,
  },
  {
    href: '/videos_de_formation',
    label: 'Vidéos de formation',
    Icon: UsersIcon,
  },
  {
    href: '/restricted-users',
    label: 'Utilisateurs restreints',
    Icon: UsersIcon,
  },
  {
    href: '/postes',
    label: 'Postes',
    Icon: WorkIcon,
  },
  {
    href: '/poste_parents',
    label: 'Poste Parents',
    Icon: WorkIcon,
  },
  {
    href: '/document_templates',
    label: 'Templates documents',
    Icon: WorkIcon,
  },
  {
    href: '/tickets',
    label: 'Tickets',
    Icon: UsersIcon,
  },
  {
    href: '/parametres',
    label: 'Paramètres',
    Icon: SettingsIcon,
  },
]
export const RESPONSABLE_LINKS: ISideBar['links'] = [
  {
    href: '/',
    label: 'Employés',
    Icon: UserFilledIcon,
  },
  {
    href: '/horaire',
    label: 'Horaire',
    Icon: UsersIcon,
  },
  {
    href: '/actualites',
    label: 'Actualités',
    Icon: ChatIcon,
  },
  {
    href: '/drag_et_drop',
    label: 'Drag et drop',
    Icon: UsersIcon,
  },
  {
    href: '/videos_de_formation',
    label: 'Vidéos de formation',
    Icon: UsersIcon,
  },
  {
    href: '/tickets',
    label: 'Tickets',
    Icon: UsersIcon,
  },
  {
    href: '/restricted-users',
    label: 'Utilisateurs restreints',
    Icon: UsersIcon,
  },
  {
    href: '/postes',
    label: 'Postes',
    Icon: WorkIcon,
  },
  {
    href: '/poste_parents',
    label: 'Poste Parents',
    Icon: WorkIcon,
  },
  {
    href: '/document_templates',
    label: 'Templates documents',
    Icon: WorkIcon,
  },

  {
    href: '/parametres',
    label: 'Paramètres',
    Icon: SettingsIcon,
  },
]
export const USER_LINKS: ISideBar['links'] = [
  {
    href: '/actualites',
    label: 'Actualités',
    Icon: ChatIcon,
  },
  {
    href: '/',
    label: 'Documents',
    Icon: UserFilledIcon,
  },
  {
    href: '/horaire',
    label: 'Horaire',
    Icon: CalendarIcon,
  },

  // {
  //     href: "/support_client",
  //     label: "Besoin d'aide?s",
  //     Icon: UsersIcon,
  // },
  {
    href: '/videos_de_formation',
    label: 'Vidéos de formation',
    Icon: UsersIcon,
  },
  {
    href: '/client_support',
    label: "Besoin d'aide?",
    Icon: UsersIcon,
  },
  {
    href: '/parametres',
    label: 'Paramètres',
    Icon: SettingsIcon,
  },
]

export const ADMIN_LOGO: ISideBar['logo'] = (
  <div className={cn('flex items-center gap-4')}>
    <Image src={Logo} alt="Logo" width={80} height={80} />
    {/* <span className={cn("H3 text-grey-scale-900")}>Flashwork</span> */}
  </div>
)

export const ADMIN_SIDEBAR = () => {
  const { session } = useAuthStore()
  const list =
    session?.role === 'SUPER_ADMIN'
      ? ADMIN_LINKS
      : session?.role === 'RESPONSABLE'
        ? RESPONSABLE_LINKS
        : USER_LINKS
  return {
    links: list,
    logo: ADMIN_LOGO,
  }
}
