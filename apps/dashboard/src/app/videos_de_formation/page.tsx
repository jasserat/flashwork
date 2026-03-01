'use client'
import AddTutorialModal from '@/components/ui/AddVideoModel'
import { TitleWithLinks } from '@/components/ui/components/titles/withLinks'
import { useAuthStore } from '@/zustand/auth'
import classNames from 'classnames'
import { useRouter } from 'next/navigation'
import { useState } from 'react'
import Plus from '../../assets/icons/Plus'
import VideoMainSection from '../../components/video/VideoMainSection'

const Page = () => {
  const route = useRouter()
  const [addvideoState, setAddVideoState] = useState(false)
  const { session } = useAuthStore()
  return (
    <div className={classNames('p-8 h-full', 'bg-grey-scale-50')}>
      <AddTutorialModal
        handelDelete={function (): void {
          throw new Error('Function not implemented.')
        }}
        setIsOpen={setAddVideoState}
        isOpen={addvideoState}
        allResponsables={undefined}
      />
      <div className="bg-white py-10 px-8 rounded-[16px]">
        {session?.role === 'USER' ? (
          <TitleWithLinks
            containerClassName={classNames('mb-10')}
            links={[
              {
                href: '#',
                label: 'FlashWork',
              },
              {
                href: '#',
                label: 'Vidéos de formation',
              },
            ]}
            title="Vidéos de formation"
          />
        ) : (
          <TitleWithLinks
            containerClassName={classNames('mb-10')}
            links={[
              {
                href: '#',
                label: 'FlashWork',
              },
              {
                href: '#',
                label: 'Vidéos de formation',
              },
            ]}
            title="Vidéos de formation"
            btn_2="Ajouter"
            btn_2_icon={<Plus />}
            btn_2_fn={() => setAddVideoState(true)}
          />
        )}

        <VideoMainSection />
      </div>
    </div>
  )
}

export default Page
