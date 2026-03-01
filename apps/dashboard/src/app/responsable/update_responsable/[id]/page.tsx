'use client'
import ResponsableUpdateForm from '@/components/Responsables/update/ResponsableUpdateForm'
import { TitleWithLinks } from '@/components/ui/components/titles/withLinks'
import { axiosGetResponsableByAccountId } from '@repo/api'
import { useMutation } from '@tanstack/react-query'
import classNames from 'classnames'
import { useParams } from 'next/navigation'
import { useEffect, useState } from 'react'
import toast from 'react-hot-toast'

const page = () => {
  const params = useParams()
  const id = params?.id as string
  const [allResponsables, setAllResponsables] = useState<any>()
  const { mutate: fetchResponsables, isPending } = useMutation({
    mutationFn: axiosGetResponsableByAccountId,
    onSuccess: (data: any) => {
      setAllResponsables(data.data.result || [])
    },
    onError: (error: any) => {
      toast.error(
        error?.message || 'Erreur lors du chargement des responsables'
      )
    },
  })
  useEffect(() => {
    fetchResponsables(id)
  }, [])
  if (isPending) {
    return (
      <div className="w-full h-full flex items-center justify-center">
        <p>Chargement...</p>
      </div>
    )
  }
  return (
    <div className={classNames('p-8 h-full', 'bg-grey-scale-50')}>
      <div className="bg-white py-10 px-8 rounded-[16px]">
        <TitleWithLinks
          containerClassName={classNames('mb-10')}
          links={[
            {
              href: '#',
              label: 'Flashwork',
            },
            {
              href: '/responsable/',
              label: 'Responsable',
            },
            {
              href: '#',
              label: `Modifier`,
            },
          ]}
          title="Responsable"
        />
        <div className="w-full h-full flex items-start gap-8 ">
          <ResponsableUpdateForm allResponsables={allResponsables} />
        </div>
      </div>
    </div>
  )
}

export default page
