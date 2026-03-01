'use client'

import UpdateEnterpriseForm from '@/components/entreprise/UpdateForm'
import { TitleWithLinks } from '@/components/ui/components/titles/withLinks'
import { axiosGetEnterpriseById } from '@repo/api'
import { TEnterprise } from '@repo/db'
import { useMutation } from '@tanstack/react-query'
import cn from 'classnames'
import { useParams } from 'next/navigation'
import { useEffect, useState } from 'react'
import toast from 'react-hot-toast'

export default function Index() {
  const params = useParams()
  const id = params?.id as string
  const [enterprise, setEnterprise] = useState<TEnterprise>()

  const { mutate: getEnterprise, isPending } = useMutation({
    mutationKey: ['getEnterprises'],
    mutationFn: axiosGetEnterpriseById,
    onSettled: (data, error) => {
      if (error) {
        toast.error(error.message)
      } else if (data?.data.result) {
        setEnterprise(data.data.result)
      }
    },
  })

  useEffect(() => {
    getEnterprise(id)
  }, [])
  if (isPending) {
    return (
      <div className="w-full h-full flex items-center justify-center">
        <p>Chargement...</p>
      </div>
    )
  }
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
              label: `Mettre à jour`,
            },
          ]}
          title="Entreprise"
        />
        <div className="w-full h-full flex items-start gap-8 ">
          {enterprise && <UpdateEnterpriseForm enterprise={enterprise} />}
        </div>
      </div>
    </div>
  )
}
