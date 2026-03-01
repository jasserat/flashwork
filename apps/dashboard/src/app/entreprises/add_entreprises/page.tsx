'use client'

import AddEnterpriseForm from '@/components/entreprise/Form'
import { TitleWithLinks } from '@/components/ui/components/titles/withLinks'
import cn from 'classnames'

export default function Index() {
  return (
    <div className={cn('p-8 h-full', 'bg-grey-scale-50')}>
      <div className="bg-white py-10 px-8 rounded-[16px]">
        <TitleWithLinks
          containerClassName={cn('mb-10')}
          links={[
            {
              href: '/',
              label: 'Flashwork',
            },
            {
              href: '/entreprises/',
              label: 'Entreprises',
            },
            {
              href: '#',
              label: `Ajouter un entreprise`,
            },
          ]}
          title="Entreprise"
        />
        <div className="w-full h-full flex items-start gap-8 ">
          <AddEnterpriseForm />
        </div>
      </div>
    </div>
  )
}
