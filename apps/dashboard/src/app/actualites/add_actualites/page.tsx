'use client'
import SimpleBtn from '@/components/ui/buttons/SimpleBtn'
import NewsRecipientSelector from '@/components/ui/components/dropdown/NewsRecipientSelector'
import SimpleInput from '@/components/ui/components/inputs/SimpleInput'
import { TitleWithLinks } from '@/components/ui/components/titles/withLinks'
import LabeledDropdownMenu from '@/components/ui/dropDown/LabelDropDown'
import LabelDropDownNewsType from '@/components/ui/dropDown/LabelDropDownNewsType'
import DraftEditor from '@/components/ui/rich text editor/RTEComponent'
import { useAuthStore } from '@/zustand/auth'
import {
  axiosCreateNews,
  axiosGetAllEnterprises,
  axiosGetEnterprisesByUser,
  AxiosgetProfileInfo,
} from '@repo/api'
import { TAccount, TEnterprise } from '@repo/db'
import { useMutation } from '@tanstack/react-query'
import classNames from 'classnames'
import { useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import toast from 'react-hot-toast'
const Page = () => {
  const user = useAuthStore((state) => state.session)
  const route = useRouter()
  const { register, getValues, setValue, reset, watch } = useForm()

  const [type, setType] = useState('ANNOUNCEMENT')
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')

  const { mutate } = useMutation({
    mutationFn: axiosCreateNews,
    mutationKey: ['CreateNews'],
    onSuccess: () => {
      toast.success('Actualité ajoutée avec succès')

      route.push('/actualites')
    },
    onError: () => toast.error("Erreur lors de l'ajout de l'actualité"),
  })

  if (!user) return null
  if (user.role === 'USER') {
    route.push('/')
    return null
  }

  const [profile, setprofile] = useState<TAccount>()
  const { session } = useAuthStore()

  const { mutate: getprofile } = useMutation({
    mutationKey: ['getprofiles'],
    mutationFn: AxiosgetProfileInfo,
    onSettled: (data, error) => {
      if (error) {
        toast.error(error.message)
      } else if (data?.data.result) {
        setprofile(data.data.result)
      }
    },
  })

  useEffect(() => {
    getprofile()
  }, [])
  const [enterprise, setEnterprise] = useState<TEnterprise[]>([])
  const [selectedRecipients, setSelectedRecipients] = useState<string[]>([])

  const [enterpriseUser, setEnterpriseUser] = useState<TEnterprise>()
  const { mutate: getEnterprise } = useMutation({
    mutationKey: ['getEnterprises'],
    mutationFn: axiosGetAllEnterprises,
    onSettled: (data, error) => {
      if (error) {
        toast.error(error.message)
      } else if (data?.data.result) {
        setEnterprise(data.data.result)
      }
    },
  })

  const { mutate: getEnterpriseUser } = useMutation({
    mutationKey: ['getEnterprises'],
    mutationFn: axiosGetEnterprisesByUser,
    onSettled: (data, error) => {
      if (error) {
        toast.error(error.message)
      } else if (data?.data.result) {
        setEnterpriseUser(data.data.result[0])
      }
    },
  })

  const selectedEnterpriseId = watch('enterpriseId')

  const enterpriseOptions = [
    { label: 'Tous', value: '' }, // or { label: "All", value: "" } if using English
    ...enterprise.map((ent) => ({
      label: ent.name,
      value: ent.id,
    })),
  ]

  useEffect(() => {
    if (!selectedEnterpriseId) return

    const matchedEnterprise = enterprise.find(
      (ent) => ent.id === selectedEnterpriseId
    )

    const responsableName =
      //@ts-ignore
      matchedEnterprise?.responsable?.name || 'Aucun responsable'

    setValue('Responsable', responsableName)
  }, [selectedEnterpriseId, enterprise, setValue])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (session?.role === 'SUPER_ADMIN') {
      mutate({
        type,
        title,
        content,
        state: 'New',
        enterpriseId: getValues('enterpriseId'),
        recipients: selectedRecipients.map((id) => ({ accountId: id })),
      })
    } else {
      mutate({
        type,
        title,
        content,
        state: 'New',
        enterpriseId: profile ? profile?.enterpriseId : '',
        recipients: selectedRecipients.map((id) => ({ accountId: id })),
      })
    }
  }
  useEffect(() => {
    if (session?.role === 'SUPER_ADMIN') {
      getEnterprise()
    } else {
      getEnterpriseUser()
    }
  }, [])

  return (
    <div className={classNames('p-8 h-full', 'bg-grey-scale-50')}>
      <div className="bg-white py-10 px-8 rounded-[16px]">
        <TitleWithLinks
          containerClassName={classNames('mb-10')}
          links={[
            { href: '/', label: 'FlashWork' },
            { href: '/actualites/', label: 'Actualités' },
            { href: '#', label: 'Ajouter une actualité' },
          ]}
          title="Actualités"
        />
        <form
          onSubmit={handleSubmit}
          className="bg-white w-full flex flex-col items-center p-6 rounded-2xl gap-4"
        >
          <LabelDropDownNewsType
            buttonLabel="Sélectionner"
            label="Type d’actualités"
            name="actuality_type"
            options={[
              { label: 'Annonce', value: 'ANNOUNCEMENT' },
              { label: 'Mise à jour', value: 'UPDATE' },
              { label: 'Autre', value: 'OTHER' },
            ]}
            value={type}
            onChange={setType} // this is correct for local state
            icon
          />
          {session?.role === 'SUPER_ADMIN' ? (
            <LabeledDropdownMenu
              buttonLabel="Lieu de travail"
              name="enterpriseId"
              options={enterpriseOptions}
              setValue={setValue}
              label="Lieu de travail"
              icon={true}
            />
          ) : (
            <SimpleInput
              name="enterpriseId"
              placeholder="Lieu de travail"
              register={() => {}}
              title="Lieu de travail"
              value={enterpriseUser?.name}
            />
          )}

          <NewsRecipientSelector
            selected={selectedRecipients}
            onChange={setSelectedRecipients}
          />
          <SimpleInput
            name="title"
            placeholder="Écrivez ici"
            register={() => {}}
            title="Titre"
            value={title}
            onChange={(e: any) => setTitle(e.target.value)}
          />
          <div className="w-full flex flex-col items-start gap-3">
            <label
              htmlFor="text_editor"
              className="text-sm font-medium text-black font-Nunito"
            >
              Contenu
            </label>
            <DraftEditor onChangeContent={setContent} />
          </div>
          <div className="w-full flex items-center justify-start">
            <SimpleBtn style="black" title="Publier" type="submit" />
          </div>
        </form>
      </div>
    </div>
  )
}
export default Page
