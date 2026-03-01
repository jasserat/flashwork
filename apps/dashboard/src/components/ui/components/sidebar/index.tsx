'use client'
import { ArrowIcon } from '@/assets/icons/components/arrow'
import Login from '@/assets/icons/Login'
import { VerifyPathname } from '@/utils/pathname'
import { useAuthStore } from '@/zustand/auth'
import { axiosLogout } from '@repo/api'
import { useMutation } from '@tanstack/react-query'
import cn from 'classnames'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { useRef } from 'react'
import toast from 'react-hot-toast'
import { SideBardLinkButton } from '../buttons/sideBarLink'
import { ISideBar } from './interfaces'
export * from './example'
export * from './interfaces'

/**
 * A component that renders a side bar with a given logo and array of links.
 * Each link is rendered as a `SideBardLinkButton` with the given label and icon.
 * If the link's href is `#`, then the button is rendered with the `isRed` prop
 * set to `true`.
 *
 * @param {ISideBar} props
 * @returns {JSX.Element}
 * @example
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
 */
export const SideBar = ({ links, logo }: ISideBar) => {
  const { setSession, setToken, setAccount } = useAuthStore()
  const pathname = usePathname()
  const { push } = useRouter()
  const bg_ref = useRef<HTMLDivElement>(null)
  const side_ref = useRef<HTMLDivElement>(null)
  const input_ref = useRef<HTMLInputElement>(null)

  const { mutate: logout } = useMutation({
    mutationKey: ['logout'],
    mutationFn: axiosLogout,
    onSettled: (data, error) => {
      if (error) {
        toast.error(error.message)
      } else if (data?.data.result) {
        toast.success(data.data.message || 'Déconnexion réussie')
      }
    },
  })

  const handleLogout = () => {
    logout()
    setToken(null)

    setSession(null)
    setAccount(null)
  }
  return (
    <>
      <div
        data-display={false}
        ref={bg_ref}
        className={cn(
          'fixed top-0 left-0 w-full h-screen bg-grey-scale-500/50 z-10',
          'transition-all duration-100',
          'xl:!opacity-0 xl:!pointer-events-none',
          '[&[data-display="false"]]:opacity-0',
          '[&[data-display="false"]]:pointer-events-none'
        )}
      />

      <div
        data-display={false}
        ref={side_ref}
        className={cn(
          'max-w-[259px] w-[259px] min-h-screen',
          'bg-white',
          'px-3 py-[27px]',
          'flex flex-col gap-7',
          'top-0 left-0 z-10',
          'max-xl:fixed',
          'transition-all duration-100',
          'translate-x-0',
          '[&[data-display="false"]]:translate-x-[-100%]',
          'xl:!translate-x-0'
        )}
      >
        <div
          className={cn(
            'absolute top-[50%] right-0',
            'translate-x-[50%] translate-y-[-50%]',
            'size-10 rounded-full bg-white',
            'shadow-[0_0_10px_0] shadow-grey-scale-500/50',
            'xl:hidden',
            'flex items-center justify-center',
            'translate-x-[80%]',
            'transition-all duration-100',
            '[&:has(input:checked)>svg]:rotate-90',
            '[&:has(input:checked)]:translate-x-[50%]'
          )}
        >
          <ArrowIcon className={cn('size-6 -rotate-90', 'fill-primary-500')} />
          <input
            ref={input_ref}
            type="checkbox"
            className={cn(
              'opacity-0 top-0 left-0',
              'absolute w-full h-full',
              'cursor-pointer'
            )}
            onChange={(e) => {
              if (e.target.checked) {
                bg_ref.current?.setAttribute('data-display', 'true')
                side_ref.current?.setAttribute('data-display', 'true')
              } else {
                bg_ref.current?.setAttribute('data-display', 'false')
                side_ref.current?.setAttribute('data-display', 'false')
              }
            }}
          />
        </div>
        <div className={cn('w-full', 'flex justify-center', 'relative')}>
          {logo}
        </div>
        <ul className={cn('flex flex-col gap-2')}>
          {links.map(({ href, label, Icon, customFn, ...classnames }) => (
            <li key={`${label}-${href}-sidebar`}>
              <SideBardLinkButton
                onClick={() => {
                  bg_ref.current?.setAttribute('data-display', 'false')
                  side_ref.current?.setAttribute('data-display', 'false')
                  if (input_ref.current) input_ref.current.checked = false
                  if (customFn) customFn()
                  else push(href)
                }}
                selected={VerifyPathname(pathname, href)}
                className={cn(classnames.buttonCustomClassnames)}
                onSelectedClassName={classnames.buttonOnSelectedClassnames}
              >
                <Icon
                  className={cn(
                    'size-4 fill-none stroke-[1.5] stroke-grey-scale-500',
                    classnames.iconCustomClassnames,
                    {
                      [classnames.iconOnSelectedClassnames ||
                      'fill-white stroke-[1.5] stroke-primary-500']:
                        VerifyPathname(pathname, href),
                    }
                  )}
                />
                <Link
                  className={cn(classnames.linkCustomClassnames, {
                    [classnames.linkOnSelectedClassnames || '']: VerifyPathname(
                      pathname,
                      href
                    ),
                  })}
                  href={href}
                >
                  {label}
                </Link>
              </SideBardLinkButton>
            </li>
          ))}
          <li
            onClick={() => setSession(null)}
            className="w-full group flex items-center gap-3 cursor-pointer bg-transparent hover:bg-red py-4 px-3 font-Nunito font-bold text-base rounded-xl transition-all duration-100 ease-in-out text-[#9E9E9E] hover:text-white  "
          >
            <Login className=" group-hover:[&>path]:stroke-[#fff]" />
            <div onClick={handleLogout}>Se déconnecter</div>
          </li>
        </ul>
        <li>
          <div
            onClick={() => {
              push('/politique-de-confidentialite')
            }}
            className={cn(
              'text-xs text-gray-400 flex justify-center absolute lg:bottom-16 bottom-1 left-10 font-medium px-3 py-2',
              ' hover:text-primary-500',
              VerifyPathname(pathname, '/politique-de-confidentialite') &&
                ' text-primary-500 '
            )}
          >
            Politique de confidentialité
          </div>
        </li>
      </div>
    </>
  )
}
