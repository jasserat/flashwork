import { LogoutIcon } from '@/assets/icons/components/exit'
import LogoIcon from '@/assets/icons/components/logo'
import { UserFilledIcon, UsersIcon } from '@/assets/icons/components/user'
import cn from 'classnames'
import { SideBar } from '.'

export const SideBarExample = () => {
  return (
    <SideBar
      logo={
        <div className={cn('flex items-center gap-4')}>
          <LogoIcon className={cn('w-[61px] h-[69px]')} />
          <span className={cn('H3 text-grey-scale-900')}>Flashwork</span>
        </div>
      }
      links={[
        {
          href: '/',
          label: 'Employés',
          Icon: UserFilledIcon,
        },
        {
          href: '/responsible',
          label: 'Responsables',
          Icon: UsersIcon,
        },
        {
          href: '#',
          label: 'Se déconnecter',
          Icon: LogoutIcon,
          customFn: () => null,
          buttonCustomClassnames: cn(
            'hover:shadow-red-500/20',
            'hover:bg-red-500'
          ),
        },
      ]}
    />
  )
}
