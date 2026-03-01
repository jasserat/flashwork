'use client'
import Form from '@/components/employe/add/Form'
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
              href: '/employe/',
              label: 'Employés',
            },
            {
              href: '#',
              label: `Ajouter un employé`,
            },
          ]}
          title="Employés"
        />
        <div className="w-full h-full flex items-start gap-8 ">
          <Form />
        </div>
      </div>
    </div>
  )
}
