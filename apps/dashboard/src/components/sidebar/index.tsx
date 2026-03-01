import LogoIcon from '@/assets/icons/components/logo'
import cn from 'classnames'
import { SideBar } from '../ui/components/sidebar'
import { sidebarLinks } from './links'
export const SideBarAdmin = () => {
  return (
    <SideBar
      logo={
        <div className={cn('flex items-center gap-4')}>
          <LogoIcon className={cn('w-[61px] h-[69px]')} />
          <span className={cn('H3 text-grey-scale-900')}>Flashwork</span>
        </div>
      }
      links={sidebarLinks}
    />
  )
}
