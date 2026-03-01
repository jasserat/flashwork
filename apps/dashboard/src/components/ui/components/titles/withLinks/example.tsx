import cn from 'classnames'
import { TitleWithLinks } from '.'

export const TitleWithLinksExample = () => {
  return (
    <TitleWithLinks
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
  )
}
