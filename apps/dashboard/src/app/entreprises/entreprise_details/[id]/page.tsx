'use client'
import { useMutation } from '@tanstack/react-query'
import classNames from 'classnames'
import Image from 'next/image'
import { useEffect, useState } from 'react'

import LocationPin from '@/assets/icons/LocationPin'
import Mail from '@/assets/icons/Mail'
import Phone from '@/assets/icons/Phone'
import EntrepriseEmploye from '@/components/entreprise/EntrepriseEmploye'
import EntrepriseResponsable from '@/components/entreprise/EntrepriseResponsable'
import EntrpriseGenerale from '@/components/entreprise/EntrpriseGenerale'
import { TitleWithLinks } from '@/components/ui/components/titles/withLinks'
import { axiosGetEnterpriseById, axiosUpdateEnterprise } from '@repo/api'
import { TEnterprise } from '@repo/db'
import { useParams } from 'next/navigation'
import toast from 'react-hot-toast'
import image from '../../../../assets/images/Sushix_picture.png'

const list = [
  {
    label: 'Steven@gmail.com',
    icon: <Mail />,
  },
  {
    label: 'rue bouvier',
    icon: <LocationPin />,
  },
  {
    label: '054152166416',
    icon: <Phone />,
  },
]

const Page = () => {
  const [isSelected, setIsSelected] = useState<
    'Général' | 'Employé' | 'Responsable'
  >('Général')
  const params = useParams()
  const id = params?.id as string
  const [enterprise, setEnterprise] = useState<TEnterprise>()

  const [imageUrl, setImage] = useState('')

  const { mutate: getEnterprise } = useMutation({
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
  const { mutate, isPending } = useMutation({
    mutationKey: ['submit7shiftsToken'],
    mutationFn: ({ id, data }: { id: string; data: any }) =>
      axiosUpdateEnterprise(id, data),
    onSuccess: (data) => {
      //@ts-ignore
      toast.success(data?.data?.msg || 'entreprise enregistré avec succès !')
      setImage(data.data.result.picture || '')
    },
    onError: () => toast.error('Échec de l’enregistrement du token'),
  })

  useEffect(() => {
    getEnterprise(id)
  }, [])
  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const imageUrl = URL.createObjectURL(file)
      if (enterprise) {
        const formData = new FormData()
        formData.append('file', file)
        formData.append('name', enterprise?.name || '')
        mutate({
          id,
          data: formData,
        })
      }
      // If you're using useState for `image`, do:
      setImage(imageUrl)
      // Optionally, upload to server here.
    }
  }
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
            {
              href: '/entreprises/',
              label: 'Entreprises',
            },
            {
              href: '#',
              label: 'Détail',
            },
          ]}
          title="Entreprise"
        />
        <div className="w-full flex flex-col lg:flex-row items-start gap-8">
          <div className="rounded-2xl bg-white p-6 w-full lg:w-1/4 flex flex-col items-center gap-6">
            <label htmlFor="logo-upload" className="cursor-pointer">
              <Image
                alt="Logo"
                src={imageUrl || enterprise?.picture || image}
                width={200}
                height={200}
                className="rounded-full object-cover"
              />
              <input
                id="logo-upload"
                type="file"
                accept="image/*"
                onChange={handleImageChange}
                className="hidden"
              />
            </label>

            <div className="gap-2 flex flex-col w-full items-center">
              <h3 className="font-bold font-Nunito text-xl text-grey-scale-900">
                {enterprise?.name}
              </h3>
              <span className="text-sm text-gray-600 font-Nunito font-normal">
                Business
              </span>
            </div>

            <div className="flex flex-col items-start w-full gap-4">
              <span className="gap-2 flex items-center justify-center text-sm font-semibold font-Nunito text-grey-scale-900">
                <Mail />
                {enterprise?.email}
              </span>

              <span className="gap-2 flex items-center justify-center text-sm font-semibold font-Nunito text-grey-scale-900">
                <LocationPin />
                {enterprise?.address}
              </span>

              <span className="gap-2 flex items-center justify-center text-sm font-semibold font-Nunito text-grey-scale-900">
                <Phone />
                {enterprise?.phone}
              </span>
              {enterprise?.tipPolicyUrl && (
                <a
                  href={enterprise.tipPolicyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  download
                  className="mt-2 inline-flex items-center gap-2 text-sm font-semibold text-green-600 hover:underline"
                >
                  📄 Télécharger la charte de pourboire
                </a>
              )}
            </div>
          </div>

          <div className="bg-white w-full lg:w-3/4 flex flex-col items-center p-6 rounded-2xl gap-6">
            <div className="w-full justify-start flex items-center gap-4  ">
              <span
                className={`cursor-pointer py-3 transition-all duration-300 ease-in-out ${
                  isSelected === 'Général'
                    ? 'font-bold text-sm font-Nunito border-b-2 border-primary-500 text-primary-500'
                    : 'font-semibold text-sm font-Nunito text-grey-scale-600'
                } `}
                onClick={() => setIsSelected('Général')}
              >
                Général
              </span>
              <span
                className={`cursor-pointer py-3 transition-all duration-300 ease-in-out ${
                  isSelected === 'Employé'
                    ? 'font-bold text-sm font-Nunito border-b-2 border-primary-500 text-primary-500'
                    : 'font-semibold text-sm font-Nunito text-grey-scale-600'
                } `}
                onClick={() => setIsSelected('Employé')}
              >
                Employé
              </span>
              <span
                className={`cursor-pointer py-3 transition-all duration-300 ease-in-out ${
                  isSelected === 'Responsable'
                    ? 'font-bold text-sm font-Nunito border-b-2 border-primary-500 text-primary-500'
                    : 'font-semibold text-sm font-Nunito text-grey-scale-600'
                } `}
                onClick={() => setIsSelected('Responsable')}
              >
                Responsable
              </span>
            </div>
            {isSelected === 'Général' && enterprise && (
              <EntrpriseGenerale data={enterprise} />
            )}
            {isSelected === 'Employé' && <EntrepriseEmploye Ent={enterprise} />}
            {isSelected === 'Responsable' && enterprise && (
              <EntrepriseResponsable Ent={enterprise} />
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Page
