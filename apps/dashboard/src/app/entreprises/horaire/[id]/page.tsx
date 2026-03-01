import EntrepriseCalenderComponent from '@/components/ui/calander/EntrepriseCalenderComponent'
import { TitleWithLinks } from '@/components/ui/components/titles/withLinks'
import classNames from 'classnames'

const page = () => {
  return (
    <div className={classNames('p-8 h-full', 'bg-grey-scale-50')}>
      <div className="bg-white py-10 px-8 rounded-[16px]">
        <TitleWithLinks
          containerClassName={classNames('mb-10')}
          links={[
            {
              href: '/',
              label: 'Flashwork',
            },

            { href: '/entreprises/', label: 'Entreprises' },
            {
              href: '#',
              label: 'Horaire',
            },
          ]}
          title="Horaire"
        />
        <EntrepriseCalenderComponent />
      </div>
    </div>
  )
}

export default page
