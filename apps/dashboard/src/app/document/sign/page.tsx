'use client'
import BackwordArrow from '@/assets/icons/BackwordArrow'
import ForwardArrow from '@/assets/icons/ForwardArrow'
import { TitleWithLinks } from '@/components/ui/components/titles/withLinks'
import SignaturePad from '@/components/ui/SignaturePad'
import classNames from 'classnames'
import { useRouter } from 'next/navigation'
import React, { useState } from 'react'

const page = () => {
  const route = useRouter()
  const [step, setStep] = useState<'sign' | 'conferm'>('sign')
  return (
    <div className={classNames('p-8 h-full', 'bg-grey-scale-50')}>
      <div className="bg-white py-10 px-8 rounded-[16px]">
        <TitleWithLinks
          containerClassName={classNames('mb-10')}
          links={[
            {
              href: '#',
              label: 'Flashword',
            },
            {
              href: '#',
              label: 'Documents',
            },
          ]}
          title="Documents"
        />
        <div className="bg-white rounded-2xl p-8 flex flex-col items-center gap-6">
          <div className="flex items-center gap-20">
            <BackwordArrow
              className="mouse-over hover:-rotate-6 hover:-translate-x-1"
              onClick={() => route.push('/')}
            />
            <ForwardArrow className="mouse-over hover:rotate-6 hover:translate-x-1" />
          </div>
          <SignaturePad />
        </div>
      </div>
    </div>
  )
}

export default page
