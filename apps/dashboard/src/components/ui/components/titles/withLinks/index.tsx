import cn from 'classnames'
import { ITitleWithLinks } from './interfaces'
import { TitleLink } from './link'

/**
 * A component that displays a title with a list of links.
 * Each link can optionally display an icon if it is not the last in the list.
 *
 * @param {ITitleWithLinks} props - The props for the component.
 * @param {string} props.title - The title to display.
 * @param {Omit<ITitleLink, 'has_icon'>[]} props.links - An array of link items.
 * @param {string} [props.titleClassName] - Additional classnames for the title element.
 * @param {string} [props.containerClassName] - Additional classnames for the container element.
 * @param {string} [props.linksContainerClassName] - Additional classnames for the links container element.
 * @returns {JSX.Element} A styled component with a title and a list of links.
 * @example
 * <TitleWithLinks
        linksContainerClassName="gap-6"
        titleClassName="text-red-500"
        links={[
          {
            href: '#',
            label: 'Flashwork',
            linkClassName: cn('text-red-500'),
          },
          {
            href: '/',
            label: 'Vidéos de formation',
          },
        ]}
        title="Vidéos de formation"
    />
 */

export const TitleWithLinks = ({
  links,
  title,
  titleClassName,
  linksContainerClassName,
  containerClassName,
  btn_1,
  btn_2,
  btn_1_fn,
  btn_2_fn,
  btn_1_icon,
  btn_2_icon,
  selectedValues = {},
}: ITitleWithLinks) => {
  return (
    <div className="w-full h-auto flex flex-col lg:flex-row  justify-between items-center">
      <div className={cn('flex flex-col gap-4', containerClassName)}>
        <h1 className={cn('H3', titleClassName)}>{title}</h1>
        <ul className={cn('flex items-center gap-2', linksContainerClassName)}>
          {links.map((link, index) => {
            return (
              <TitleLink
                key={`title-link-${link.label}`}
                {...link}
                has_icon={index !== links.length - 1}
                is_selected={index === links.length - 1}
              />
            )
          })}
        </ul>
      </div>
      <div className="flex items-center gap-5">
        {btn_1 && (
          <button
            onClick={btn_1_fn}
            className={`${
              Object.values(selectedValues || {}).every((v) => v === false) &&
              'opacity-40'
            } mouse-over w-full flex min-w-[145px items-center bg-white justify-center gap-2 py-4 px-3 rounded-[10px] border border-grey-scale-900  text-grey-scale-900 text-base font-bold`}
          >
            <span>{btn_1_icon}</span>
            <span className="text-nowrap">
              {btn_1}{' '}
              {Object.values(selectedValues || {}).every((v) => v === false)
                ? '(0)'
                : `(${Object.values(selectedValues || {}).filter((v) => v).length})`}
            </span>
          </button>
        )}
        {btn_2 && (
          <button
            onClick={btn_2_fn}
            className="mouse-over w-full min-w-[145px] flex items-center justify-center bg-grey-scale-900 gap-2 py-4 px-3 rounded-[10px] border border-grey-scale-900  text-white text-base font-bold"
          >
            <span>{btn_2_icon}</span>
            <span>{btn_2}</span>
          </button>
        )}
      </div>
    </div>
  )
}
