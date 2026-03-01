'use client'
import Download from '@/assets/icons/Download'
import SimpleBtn from '@/components/ui/buttons/SimpleBtn'
import SimpleInput from '@/components/ui/components/inputs/SimpleInput'
import { TitleWithLinks } from '@/components/ui/components/titles/withLinks'
import LabeledDropdownMenu from '@/components/ui/dropDown/LabelDropDown'
import DraftEditor from '@/components/ui/rich text editor/RTEComponent'
import { axiosCreateTicket, AxiosgetProfileInfo } from '@repo/api'
import { TAccount } from '@repo/db'
import { useMutation } from '@tanstack/react-query'
import classNames from 'classnames'
import { useEffect, useRef, useState } from 'react'
import { useForm } from 'react-hook-form'
import toast from 'react-hot-toast'

const Page = () => {
  const { register, handleSubmit, setValue } = useForm()
  const [content, setContent] = useState('')
  const [profile, setProfile] = useState<TAccount>()
  const [type, setType] = useState('PLAINTE')
  const [category, setCategory] = useState('Paie')
  const fileInputRef = useRef<HTMLInputElement>(null)
  const [file, setFile] = useState<File | null>(null)

  const { mutate: getProfile } = useMutation({
    mutationKey: ['getprofiles'],
    mutationFn: AxiosgetProfileInfo,
    onSettled: (data, error) => {
      if (error) toast.error(error.message)
      else if (data?.data.result) setProfile(data.data.result)
    },
  })

  useEffect(() => {
    getProfile()
  }, [])

  const { mutate, isPending } = useMutation({
    mutationFn: async (formData: FormData) => axiosCreateTicket(formData),
    mutationKey: ['createTicket'],
    onSuccess: () => toast.success('Ticket ajouté avec succès'),
  })

  const onSubmit = (data: any) => {
    if (!profile?.id || !profile.enterpriseId) {
      toast.error('Profil incomplet.')
      return
    }

    const formData = new FormData()
    formData.append('title', data.title)
    formData.append('type', 'PLAINTE')
    formData.append('category', category)
    formData.append('content', JSON.stringify(content))
    formData.append('accountId', profile.id)
    formData.append('enterpriseId', profile.enterpriseId)
    if (file) {
      formData.append('file', file)
    }

    mutate(formData)
  }

  return (
    <div className={classNames('p-8 h-full', 'bg-grey-scale-50')}>
      <div className="bg-white py-10 px-8 rounded-[16px]">
        <TitleWithLinks
          containerClassName={classNames('mb-10')}
          links={[
            { href: '/', label: 'Flashwork' },
            { href: '#', label: "Besoin d'aide?" },
          ]}
          title="Créer un ticket"
        />

        <form
          onSubmit={handleSubmit(onSubmit)}
          className="bg-white w-full flex flex-col items-center p-6 rounded-2xl gap-4 mt-8"
        >
          {/* <LabeledDropdownMenu
                        buttonLabel="Sélectionner"
                        label="Type de problème"
                        name="problem_type"
                        options={[
                            { label: "Plainte", value: "PLAINTE" },
                            { label: "Demande", value: "DEMANDE" },
                        ]}
                        setValue={setType}
                        icon={true}
                    /> */}

          <LabeledDropdownMenu
            buttonLabel="Sélectionner"
            label="Type de problème"
            name="problem_category"
            options={[
              { label: 'Paie', value: 'Paie' },
              {
                label: "Besoin d'aide avec un collègue",
                value: "Besoin d'aide avec un collègue",
              },
              {
                label: 'Idée pour améliorer le commerce',
                value: 'Idée pour améliorer le commerce',
              },
              { label: 'Autre', value: 'Autre' },
            ]}
            setValue={setCategory}
            icon={true}
          />

          <SimpleInput
            name="title"
            placeholder="Écrivez ici"
            register={register}
            title="Titre"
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

          <div className="w-full flex flex-col items-start gap-2">
            <label className="relative inline-block mt-4">
              <input
                type="file"
                accept=".pdf,image/*"
                onChange={(e) => setFile(e.target.files?.[0] || null)}
                className="hidden"
                id="file-upload"
              />
              <label
                htmlFor="file-upload"
                className="cursor-pointer  px-2 w-full flex items-center justify-center gap-2 py-3 rounded-[10px]  bg-primary-500 text-white"
              >
                <Download className="[&>path]:stroke-[#fff]" />
                <span>Téléverser un document (Optionnel)</span>
              </label>
            </label>

            {file && <p className="mt-2 text-sm text-gray-700">{file.name}</p>}
          </div>

          <div className="w-full flex items-center justify-start">
            <SimpleBtn
              style="black"
              title={isPending ? 'Envoi...' : 'Publier'}
              type="submit"
            />
          </div>
        </form>
      </div>
    </div>
  )
}

export default Page
