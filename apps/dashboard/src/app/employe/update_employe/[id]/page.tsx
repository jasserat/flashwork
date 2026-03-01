'use client'

import { useMutation } from '@tanstack/react-query'
import cn from 'classnames'
import { useParams, useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import toast from 'react-hot-toast'

// UI Components
import { SideBar } from '@/components/employe/details/SideBar'
import SimpleInput from '@/components/ui/components/inputs/SimpleInput'
import { TitleWithLinks } from '@/components/ui/components/titles/withLinks'
import LabeledDropdownMenu from '@/components/ui/dropDown/LabelDropDown'

// API & Types
import {
  axiosCreateDocument,
  axiosDeleteUser,
  axiosGetAllDocuments,
  axiosGetAllEnterprises,
  axiosGetEnterpriseById,
  axiosGetResponsableByAccountId,
  axiosUpdateAccountAdmin,
  axiosupdateAccountSpecimenLink,
} from '@repo/api'
import { TEnterprise } from '@repo/db'

// Assets
import image from '../../../../assets/images/profile_picture.jpg'

// Types
type TForm = {
  name: string
  sexe: 'HOMME' | 'FEMME' | 'AUTRE'
  birthDate: string
  email: string
  phone: string
  job: string
  enterpriseId: string
  matricule: string
  addressLine1: string
  addressLine2: string
  city: string
  tauxhoraire: any
  state: string
  postalCode: string
  country: string
  tipAttribution: string
  hireDate: any
  nas?: string
  permisDeTravail?: any
}

export default function Index() {
  // ----------------------
  // Setup
  // ----------------------
  const { id } = useParams() as { id: string }
  const { register, setValue, getValues, reset, watch } = useForm<TForm>()

  const [responsable, setResponsable] = useState<any>(null)
  const [docs, setDocs] = useState<any[]>([])
  const [enterprise, setEnterprise] = useState<any>()
  const [enterprises, setEnterprises] = useState<TEnterprise[]>([])
  const [isSelected, setIsSelected] = useState<'general' | 'document'>(
    'general'
  )
  const [addDocument, setAddDocument] = useState(false)

  // ----------------------
  // Queries & Mutations
  // ----------------------

  // Get Responsable by ID
  const { mutate: fetchResponsable, isPending: isLoadingResponsable } =
    useMutation({
      mutationFn: axiosGetResponsableByAccountId,
      onSuccess: (data) => setResponsable(data.data.result),
      onError: (err: any) =>
        toast.error(
          err?.message || 'Erreur lors du chargement des responsables'
        ),
    })

  useEffect(() => {
    fetchResponsable(id)
  }, [])

  // Get Documents
  const { mutate: fetchDocuments } = useMutation({
    mutationFn: axiosGetAllDocuments,
    onSuccess: (data) => setDocs(data.data.result || []),
    onError: (err: any) =>
      toast.error(err?.message || 'Erreur lors du chargement des documents'),
  })
  const { mutate: fetchenterprise, isPending: pendings } = useMutation({
    mutationFn: axiosGetEnterpriseById,
    onSuccess: (data: any) => {
      setEnterprise(data.data.result || [])
    },
    onError: (error: any) => {
      toast.error(
        error?.message || 'Erreur lors du chargement des responsables'
      )
    },
  })

  useEffect(() => {
    fetchDocuments(id)
  }, [addDocument])
  useEffect(() => {
    if (responsable) fetchenterprise(responsable?.enterpriseId)
  }, [responsable])
  // Get Enterprises
  const { mutate: fetchEnterprises } = useMutation({
    mutationFn: axiosGetAllEnterprises,
    onSuccess: (data) => setEnterprises(data.data.result || []),
    onError: (err: any) =>
      toast.error(err?.message || 'Erreur lors du chargement des entreprises'),
  })

  useEffect(() => {
    fetchEnterprises()
  }, [])

  // Update Account
  const { mutate: updateAccount } = useMutation({
    mutationFn: axiosUpdateAccountAdmin,
    mutationKey: ['updateEmployee'],
    onSuccess: () => toast.success('Employé modifié avec succès'),
    onError: (err: any) =>
      toast.error(err?.message || "Erreur lors de la mise à jour de l'employé"),
  })
  const router = useRouter()

  // ----------------------
  // Effects & Handlers
  // ----------------------

  useEffect(() => {
    if (responsable) {
      reset({
        name: responsable.name || '',
        sexe: responsable.sexe || 'HOMME',
        birthDate: responsable.birthDate
          ? new Date(responsable.birthDate).toISOString().split('T')[0]
          : '',
        email: responsable.email || '',
        phone: responsable.phone || '',
        job: responsable.job || '',
        enterpriseId: responsable.enterpriseId || '',
        matricule: responsable.matricule || '',
        addressLine1: responsable.addressLine1 || '',
        addressLine2: responsable.addressLine2 || '',
        city: responsable.city || '',
        state: responsable.state || '',
        postalCode: responsable.postalCode || '',
        country: responsable.country || '',
        tipAttribution: responsable.tipAttribution,
        tauxhoraire: responsable.tauxhoraire
          ? parseFloat(responsable.tauxhoraire)
          : null,
        hireDate: responsable.hireDate
          ? new Date(responsable.hireDate).toISOString().split('T')[0]
          : '',
      })
    }
  }, [responsable, reset])

  const enterpriseOptions = enterprises.map((ent) => ({
    label: ent.name,
    value: ent.id,
  }))
  const { mutate: deleteemp } = useMutation({
    mutationFn: axiosDeleteUser,
    onSuccess: (data: any) => {
      toast.success(data.data.msg)
      router.back()
    },
    onError: (error: any) => {
      toast.error(error?.message)
    },
  })
  const [emp, setemp] = useState<any>()

  const selectedEnterpriseId = watch('enterpriseId')

  useEffect(() => {
    if (!selectedEnterpriseId) return

    const matchedEnterprise = enterprises.find(
      (ent) => ent.id === selectedEnterpriseId
    )
    setemp(matchedEnterprise)
  })
  const { mutate: updatepicture } = useMutation({
    mutationKey: ['submit7shiftsToken'],
    mutationFn: axiosupdateAccountSpecimenLink,
    onSuccess: (data) => {
      //@ts-ignore
      toast.success(
        data?.data?.message || 'Specimen de chèque  enregistrée avec succès ! !'
      )
    },
    onError: () => console.error('Échec de l’enregistrement du token'),
  })

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const imageUrl = URL.createObjectURL(file)

      const formData = new FormData()
      formData.append('file', file)

      updatepicture({
        userid: id,
        picture: file, // ✅ send the actual File object
      })
    }
  }
  const { mutate: uploadDocument, isPending: pendingUpload } = useMutation({
    mutationKey: ['uploadDocument'],
    mutationFn: axiosCreateDocument,
    onSuccess: () => {
      toast.success('Permis de travail téléversé avec succès.')
    },
    onError: () => {
      toast.error('Erreur lors du téléversement du permis de travail.')
    },
  })
  const onSubmit = (data: TForm) => {
    const sin = data.nas
    const role = data.job
    if (!sin || !isPotentiallyValidSin(sin)) {
      toast.error('Numéro NAS invalide')
      return
    }

    if (sin[0] === '9') {
      const file = data.permisDeTravail?.[0]
      if (!file) {
        toast.error(
          'Le permis de travail est requis pour un NAS commençant par 9.'
        )
        return
      }

      try {
        const formData = new FormData()
        formData.append('file', file)
        formData.append(
          'data',
          JSON.stringify({
            name: 'Permis De Travail',
            type: 'CONTRAT_DE_TRAVAIL',
            signNeeded: false,
            status: 'PENDING',
            Account: {
              connect: { id: id },
            },
            enterprise: {
              connect: {
                id: enterprise?.id ?? '',
              },
            },
          })
        )

        uploadDocument(formData)
      } catch (err) {
        return
      }
    }

    updateAccount({
      data: {
        name: data.name,
        //@ts-ignore
        sexe: data.sexe,
        email: data.email,
        phone: data.phone,
        matricule: data.matricule,
        birthDate: new Date(data.birthDate),
        job: 'Employé',
        enterpriseId: data.enterpriseId,
        tipAttribution: data.tipAttribution,
        addressLine1: data.addressLine1,
        addressLine2: data.addressLine2,
        city: data.city,
        state: data.state,
        postalCode: data.postalCode,
        country: data.country,
        tauxhoraire: data.tauxhoraire ? parseFloat(data.tauxhoraire) : null,
        hireDate: new Date(data.hireDate),
        id: id,
      },
    })
  }

  if (isLoadingResponsable) {
    return (
      <div className="w-full h-full flex items-center justify-center">
        <p>Chargement...</p>
      </div>
    )
  }

  // ----------------------
  // Render
  // ----------------------
  const nas = watch('nas')?.replace(/\D/g, '') ?? ''

  const showPermisField = nas.startsWith('9')
  function isPotentiallyValidSin(input: string): boolean {
    const digits = input.replace(/\D/g, '')
    if (digits.length !== 9) return false

    const multipliers = [2, 1, 2, 1, 2, 1, 2, 1, 2]
    const sum = digits
      .split('')
      .map((d, i) => parseInt(d, 10) * multipliers[i])
      .reduce((acc, val) => acc + val, 0)

    return sum % 10 === 0
  }

  return (
    <div className={cn('p-8 h-full', 'bg-grey-scale-50')}>
      <div className="bg-white py-10 px-8 rounded-[16px]">
        <TitleWithLinks
          containerClassName="mb-10"
          title="Employés"
          links={[
            { href: '/', label: 'Flashwork' },
            { href: '/employe/', label: 'Employés' },
            { href: '#', label: "Modifier l'employé" },
          ]}
        />

        <div className="w-full flex flex-col lg:flex-row items-start gap-8">
          <SideBar
            id={id}
            state="update"
            name={responsable?.name || ''}
            job_name={responsable?.job || ''}
            email={responsable?.email || ''}
            phone={responsable?.phone || ''}
            responsable={enterprise?.responsables}
            image={responsable?.picture || image}
            buisness_name={enterprise?.name || ''}
            buisness_id={enterprise?.id || ''}
            onSubmit={() => {
              const formData = getValues() // Get all registered form values
              onSubmit(formData) // Call your mutation
            }}
            deleteemp={() => {
              deleteemp(id)
            }}
            hireDate={responsable?.hireDate || ''}
          />

          <div className="w-full lg:w-3/4 flex flex-col rounded-2xl bg-white py-8 px-6 gap-8">
            <div className="flex items-center gap-4">
              <span
                onClick={() => setIsSelected('general')}
                className={cn(
                  'cursor-pointer py-3 transition-all duration-300 ease-in-out font-Nunito text-sm',
                  isSelected === 'general'
                    ? 'font-bold border-b-2 border-primary-500 text-primary-500'
                    : 'font-semibold text-grey-scale-600'
                )}
              >
                Général
              </span>
            </div>

            {/* Form Fields */}
            <div className="flex flex-col items-center gap-6">
              <SimpleInput
                name="name"
                title="Nom complet"
                placeholder="Nom complet"
                register={register}
              />

              <div className="w-full flex flex-col lg:flex-row items-center gap-5">
                <LabeledDropdownMenu
                  name="sexe"
                  label="Sexe"
                  icon
                  setValue={setValue}
                  buttonLabel={responsable?.sexe ?? 'HOMME'}
                  options={[
                    { label: 'Homme', value: 'HOMME' },
                    { label: 'Femme', value: 'FEMME' },
                    { label: 'Autre', value: 'AUTRE' },
                  ]}
                />
                <SimpleInput
                  name="birthDate"
                  type="date"
                  title="Date de naissance"
                  placeholder=""
                  register={register}
                />
              </div>

              <div className="w-full flex flex-col lg:flex-row items-center gap-5">
                <SimpleInput
                  name="email"
                  title="Adresse courriel"
                  placeholder="Adresse courriel"
                  register={register}
                  editable={false}
                />
                <SimpleInput
                  name="phone"
                  title="Numéro de téléphone"
                  placeholder="Téléphone"
                  register={register}
                />
              </div>
              <div className="w-full flex flex-col lg:flex-row items-center gap-5 ">
                <SimpleInput
                  title="Adresse Ligne 1"
                  name="addressLine1"
                  placeholder="Adresse"
                  register={register}
                  editable={true}
                />
                <SimpleInput
                  title="Adresse Ligne 2"
                  name="addressLine2"
                  placeholder="Adresse"
                  register={register}
                  editable={true}
                />
              </div>
              <div className="w-full flex flex-col lg:flex-row items-center gap-5 ">
                <SimpleInput
                  title="Ville"
                  name="city"
                  placeholder="Ville"
                  register={register}
                  editable={true}
                />
                <LabeledDropdownMenu
                  buttonLabel="Sélectionner une province"
                  name="state"
                  options={[
                    { label: 'Québec', value: 'Québec' },
                    { label: 'Ontario', value: 'Ontario' },
                    { label: 'Alberta', value: 'Alberta' },
                    {
                      label: 'Colombie-Britannique',
                      value: 'Colombie-Britannique',
                    },
                    {
                      label: 'Île-du-Prince-Édouard',
                      value: 'Île-du-Prince-Édouard',
                    },
                    { label: 'Manitoba', value: 'Manitoba' },
                    { label: 'Nouveau-Brunswick', value: 'Nouveau-Brunswick' },
                    { label: 'Nouvelle-Écosse', value: 'Nouvelle-Écosse' },
                    { label: 'Nunavut', value: 'Nunavut' },
                    { label: 'Saskatchewan', value: 'Saskatchewan' },
                    {
                      label: 'Terre-Neuve-et-Labrador',
                      value: 'Terre-Neuve-et-Labrador',
                    },
                    {
                      label: 'Territoires du Nord-Ouest',
                      value: 'Territoires du Nord-Ouest',
                    },
                    { label: 'Yukon', value: 'Yukon' },
                  ]}
                  setValue={setValue}
                  label="Province"
                  icon={true}
                />
              </div>
              <div className="w-full flex flex-col lg:flex-row items-center gap-5 ">
                <SimpleInput
                  title="Code postal"
                  name="postalCode"
                  placeholder="Code postal"
                  register={register}
                  editable={true}
                />
                <SimpleInput
                  title="Pays"
                  name="country"
                  placeholder="Pays"
                  register={register}
                  editable={true}
                />
              </div>
              <div className="w-full flex flex-col lg:flex-row items-center gap-5 ">
                <SimpleInput
                  title="Attribution du pourboires"
                  name="tipAttribution"
                  placeholder="Attribution du pourboires"
                  register={register}
                  editable={true}
                />
                <SimpleInput
                  title="Taux horaire"
                  name="tauxhoraire"
                  placeholder="Taux horaire"
                  register={register}
                  editable={true}
                />
              </div>
              <div className="w-full flex flex-col lg:flex-row items-center gap-5 ">
                <SimpleInput
                  title="Date d'embauche"
                  name="hireDate"
                  placeholder="Sélectionner une date"
                  register={register}
                  editable={true}
                  type="date"
                />
              </div>

              <div className="w-full flex flex-col lg:flex-row items-center gap-5">
                <LabeledDropdownMenu
                  name="enterpriseId"
                  label="Lieu de travail"
                  icon
                  setValue={setValue}
                  buttonLabel={emp ? emp.name : 'Non assigné'}
                  options={enterpriseOptions}
                />
                {/* <SimpleInput
                                    name="job"
                                    title="Emploi"
                                    placeholder="Emploi"
                                    register={register}
                                    editable={false}
                                /> */}
              </div>
              <div className="w-full col-span-2 mt-6">
                <h3 className="text-lg font-semibold mb-4">
                  Numéro d'assurance sociale (NAS)
                </h3>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                  <SimpleInput
                    title="Numéro NAS"
                    name="nas"
                    placeholder="310 123 123"
                    register={register}
                    editable={true}
                  />
                  {showPermisField && (
                    <div className="w-full">
                      <label className="text-sm font-medium">
                        Permis de travail (PDF ou image)
                      </label>
                      <input
                        type="file"
                        accept=".pdf,.jpg,.jpeg,.png"
                        {...register('permisDeTravail')}
                        className="mt-2 block w-full text-sm border border-gray-300 rounded p-2"
                      />
                    </div>
                  )}
                </div>
              </div>

              <SimpleInput
                name="matricule"
                title="Matricule"
                placeholder="Matricule"
                register={register}
                editable={false}
              />
            </div>

            <h3 className="text-lg font-semibold text-gray-900">
              Télécharger le Specimen de chèque
            </h3>

            {/* Upload new PDF */}
            <label className="inline-flex items-center gap-2 px-4 py-2 bg-green-600 text-gray-700 rounded-lg cursor-pointer hover:bg-green-700 transition-colors w-fit">
              📤 télécharger le spécimen de chèque
              <input
                type="file"
                accept=".pdf"
                onChange={handleImageChange}
                className="hidden"
              />
            </label>
            {/* Download existing PDF if it exists */}
            {responsable?.SpecimenLink && (
              <a
                href={responsable?.SpecimenLink}
                target="_blank"
                rel="noopener noreferrer"
                download
                className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 text-gray-700 rounded-lg hover:bg-blue-700 transition-colors w-fit"
              >
                📄 Télécharger le Specimen de chèque
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
