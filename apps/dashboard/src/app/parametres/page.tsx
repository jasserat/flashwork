'use client'
import classNames from 'classnames'
import Image from 'next/image'
import { useEffect, useState } from 'react'
import Profile from '../../assets/icons/Profile'

import CalendarIcon from '@/assets/icons/CalendarIcon'
import Download from '@/assets/icons/Download'
import SimpleInput from '@/components/ui/components/inputs/SimpleInput'
import { TitleWithLinks } from '@/components/ui/components/titles/withLinks'
import {
  axiosCreateDocument,
  AxiosgetProfileInfo,
  axiosUpdateAccount,
  axiosupdateAccountPicture,
  axiosupdateAccountSpecimenLink,
  axiosupdateTipPolicyUrl,
} from '@repo/api'
import { useMutation } from '@tanstack/react-query'

import LabeledDropdownMenu from '@/components/ui/dropDown/LabelDropDown'
import UpdatePasswordModal from '@/components/ui/UpdatePasswordModal'
import { useAuthStore } from '@/zustand/auth'
import { useForm } from 'react-hook-form'
import toast from 'react-hot-toast'
import image from '../../assets/images/profile_picture.jpg'

const list = [
  ' Notifications concernant les avertissements',
  'Notifications d’ajout d’employés',
  'Notifications d’ajout de responsables',
]

const Page = () => {
  const [isSelected, setIsSelected] = useState<
    'profile' | 'notification' | '7shifts' | '7shifts' | 'entreprise'
  >('profile')
  const [profile, setprofile] = useState<any>()
  const [sevenshift, setSevenshift] = useState('')
  const [sevenshiftUserId, setSevenshiftUserId] = useState('')
  const [passwordUpdate, setPasswordUpadate] = useState(false)

  const { register, getValues, setValue, handleSubmit, reset, watch } =
    useForm()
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
  const { mutate: updateTipPolicyUrl } = useMutation({
    mutationKey: ['uploadDocument'],
    mutationFn: axiosupdateTipPolicyUrl,
    onSuccess: () => {
      toast.success('Permis de travail téléversé avec succès.')
    },
    onError: () => {
      toast.error('Erreur lors du téléversement du permis de travail.')
    },
  })
  const { session } = useAuthStore()
  const { mutate: getprofile } = useMutation({
    mutationKey: ['getprofiles'],
    mutationFn: AxiosgetProfileInfo,
    onSettled: (data, error) => {
      if (error) {
        toast.error(error.message)
      } else if (data?.data.result) {
        setprofile(data.data.result)
        //@ts-ignore
        setSevenshiftUserId(data.data.result?.sevenshiftUserId || '')
      }
    },
  })
  const nas = watch('nas')?.replace(/\D/g, '') ?? ''
  const job = watch('job')
  const showPermisField =
    nas.startsWith('9') && ['USER', 'RESPONSABLE'].includes(job)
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

  useEffect(() => {
    getprofile()
  }, [])
  // const { mutate, isPending } = useMutation({
  //     mutationKey: ["submit7shiftsToken"],
  //     mutationFn: axiosupdateSevenShiftUserID,
  //     onSuccess: (data) => {
  //         //@ts-ignore
  //         toast.success(data?.data?.msg || "Identifiant utilisateur enregistré avec succès !");
  //     },
  //     onError: () => toast.error("Échec de l’enregistrement du Identifiant utilisateur"),
  // });

  const { mutate, isPending } = useMutation({
    mutationKey: ['submit7shiftsToken'],
    mutationFn: axiosUpdateAccount,
    onSuccess: (data) => {
      //@ts-ignore
      toast.success(data?.data?.msg || 'Compte mis à jour avec succès')
    },
    onError: () => toast.error('Échec de mis à jour'),
  })
  // const onSubmit = () => {
  //     if (!sevenshiftUserId.trim()) {
  //         toast.error("Veuillez entrer un Identifiant utilisateur.");
  //         return;
  //     }
  //     mutate({
  //         sevenshiftUserId: sevenshiftUserId,
  //     });
  // };
  const onSubmit = async (data: any) => {
    const sin = data.nas
    const role = data.job
    if (!sin) {
      const cleanedData = { ...data }
      delete cleanedData.permisDeTravail

      mutate({ data: { ...cleanedData, birthDate: new Date(data.birthDate) } })
      return
    }
    if (['EMPLOYEE', 'RESPONSABLE'].includes(role)) {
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
              name: file.name,
              type: 'CONTRAT_DE_TRAVAIL',
              signNeeded: false,
              status: 'PENDING',
              Account: {
                connect: { id: profile.id },
              },
              enterprise: {
                connect: {
                  id: profile?.enterpriseId ?? '',
                },
              },
            })
          )

          uploadDocument(formData)
        } catch (err) {
          return
        }
      }
    }

    mutate({ data: { ...data, birthDate: new Date(data.birthDate) } })
  }
  const { mutate: updateAccountSpecimenLink } = useMutation({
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

  const handleupdateAccountSpecimenLink = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0]
    if (file) {
      const imageUrl = URL.createObjectURL(file)

      const formData = new FormData()
      formData.append('file', file)

      updateAccountSpecimenLink({
        userid: profile.id,
        picture: file, // ✅ send the actual File object
      })
    }
  }

  useEffect(() => {
    if (profile) {
      setValue('id', profile?.id || '')
      setValue('email', profile?.email || '')
      setValue('name', profile?.name || '')
      setValue('phone', profile?.phone || '')
      setValue('sexe', profile?.sexe || '')
      setValue('birthDate', profile?.birthDate?.slice(0, 10) || '')
      setValue('addressLine1', profile?.addressLine1 || '')
      setValue('addressLine2', profile?.addressLine2 || '')
      setValue('city', profile?.city || '')
      setValue('state', profile?.state || '')
      setValue('postalCode', profile?.postalCode || '')
      setValue('country', profile?.country || '')
      setValue('job', profile?.role || '')
      setValue('matricule', profile?.matricule || '')
      setValue('nas', profile?.nas || '')
      setValue('bankName', profile?.bankName || '')
      setValue('institutionNumber', profile?.institutionNumber || '')
      setValue('transitNumber', profile?.transitNumber || '')
      setValue('accountNumber', profile?.accountNumber || '')
    }
  }, [profile])
  const [selectedFile, setSelectedFile] = useState<File | null>(null)

  const { mutate: updatepicture } = useMutation({
    mutationKey: ['submit7shiftsToken'],
    mutationFn: axiosupdateAccountPicture,
    onSuccess: (data) => {
      //@ts-ignore
      toast.success(data?.data?.message || 'Image enregistrée avec succès ! !')
      setImage(data.data.result.picture || '')
    },
    onError: () => console.error('Échec de l’enregistrement du token'),
  })
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      setSelectedFile(file)

      const formData = new FormData()
      formData.append('file', file)

      updateTipPolicyUrl({ id: profile.enterprise.id, data: formData })
    }
  }
  const [imageUrl, setImage] = useState('')
  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const imageUrl = URL.createObjectURL(file)
      if (profile) {
        const formData = new FormData()
        formData.append('file', file)

        updatepicture({
          picture: file, // ✅ send the actual File object
        })
      }
      // If you're using useState for `image`, do:
      setImage(imageUrl)
      // Optionally, upload to server here.
    }
  }
  return (
    <div className={classNames('p-8 h-full', 'bg-grey-scale-50')}>
      <UpdatePasswordModal
        isOpen={passwordUpdate}
        setIsOpen={setPasswordUpadate}
      />
      <div className="bg-white py-10 px-8 rounded-[16px]">
        <TitleWithLinks
          containerClassName={classNames('mb-10')}
          links={[
            {
              href: '/',
              label: 'Flashwork',
            },
            {
              href: '#',
              label: 'Paramètres',
            },
          ]}
          title="Paramètres"
        />
        <div className="w-full h-full flex flex-col lg:flex-row items-start gap-8 ">
          <div className="w-full lg:w-1/4 flex flex-col items-center gap-6 p-5 bg-white rounded-2xl">
            <div
              className={`w-full flex items-center gap-3 ${
                isSelected === 'profile' && 'bg-primary-500 rounded-[16px]'
              }  p-4 cursor-pointer`}
            >
              <Profile
                className={
                  isSelected === 'profile'
                    ? '[&]:fill-[#fff] [&>path]:stroke-[#fff]'
                    : ''
                }
              />
              <span
                className={`${
                  isSelected === 'profile'
                    ? 'text-white text-base font-Nunito'
                    : 'text-grey-scale-500'
                }`}
                onClick={() => setIsSelected('profile')}
              >
                Information du compte
              </span>
            </div>
            {profile?.role === 'RESPONSABLE' ? (
              <div
                className={`w-full flex items-center gap-3 ${
                  isSelected === 'entreprise' && 'bg-primary-500 rounded-[16px]'
                }  p-4 cursor-pointer`}
              >
                <Profile
                  className={
                    isSelected === 'entreprise'
                      ? '[&]:fill-[#fff] [&>path]:stroke-[#fff]'
                      : ''
                  }
                />
                <span
                  className={`${
                    isSelected === 'entreprise'
                      ? 'text-white text-base font-Nunito'
                      : 'text-grey-scale-500'
                  }`}
                  onClick={() => setIsSelected('entreprise')}
                >
                  Paramètres d'entreprise
                </span>
              </div>
            ) : (
              ''
            )}

            {/* <div
                            className={`w-full flex items-center gap-3 ${
                                isSelected === "notification" && "bg-primary-500 rounded-[16px]"
                            }  p-4 cursor-pointer`}
                            onClick={() => setIsSelected("notification")}
                        >
                            <Notification
                                className={
                                    isSelected === "notification"
                                        ? "[&]:fill-[#fff] [&>path]:stroke-[#fff]"
                                        : ""
                                }
                            />
                            <span
                                className={`${
                                    isSelected === "notification"
                                        ? "text-white text-base font-Nunito"
                                        : "text-grey-scale-500"
                                }`}
                            >
                                Information du compte
                            </span>
                        </div> */}
            {profile?.role != 'SUPER_ADMIN' ? (
              <div
                className={`w-full flex items-center gap-3 ${
                  isSelected === '7shifts' && 'bg-primary-500 rounded-[16px]'
                }  p-4 cursor-pointer`}
                onClick={() => setIsSelected('7shifts')}
              >
                <CalendarIcon
                  className={
                    isSelected === '7shifts' ? ' [&>path]:stroke-[#fff]' : ''
                  }
                />
                <span
                  className={`${
                    isSelected === '7shifts'
                      ? 'text-white text-base font-Nunito'
                      : 'text-grey-scale-500'
                  }`}
                >
                  7Shifts
                </span>
              </div>
            ) : (
              ''
            )}
          </div>
          {isSelected === 'profile' ? (
            <div className="w-full lg:w-3/4 flex flex-col items-start rounded-2xl bg-white py-8 px-6 gap-4">
              <label htmlFor="logo-upload" className="cursor-pointer">
                <Image
                  alt="Logo"
                  src={imageUrl || profile?.picture || image}
                  width={100}
                  height={100}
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
              <form
                onSubmit={handleSubmit(onSubmit)}
                className="w-full flex flex-col items-start gap-4"
              >
                <div className="w-full lg:w-3/4 lg:grid-cols-2 grid grid-cols-1 items-start rounded-2xl bg-white py-8  gap-4">
                  <SimpleInput
                    title="Adresse courriel"
                    name="email"
                    placeholder="Adresse courriel"
                    register={register}
                    editable={false}
                  />
                  <SimpleInput
                    title="Nom"
                    name="name"
                    placeholder="Nom"
                    register={register}
                    editable={true}
                  />
                  <SimpleInput
                    title="Numéro de téléphone "
                    name="phone"
                    placeholder="Numéro de téléphone "
                    register={register}
                    editable={false}
                  />
                  <SimpleInput
                    title="Sexe"
                    name="sexe"
                    placeholder="HOMME"
                    register={register}
                    editable={false}
                  />
                  <SimpleInput
                    title="Date de naissance"
                    type="date"
                    name="birthDate"
                    placeholder="Date de naissance"
                    register={register}
                    editable={true}
                  />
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
                    value={profile?.state}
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
                      {
                        label: 'Nouveau-Brunswick',
                        value: 'Nouveau-Brunswick',
                      },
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
                  <SimpleInput
                    title="Emploi"
                    name="job"
                    placeholder="Responsable"
                    register={register}
                    editable={false}
                  />
                  <SimpleInput
                    title="Matricule"
                    name="matricule"
                    placeholder="123456789"
                    register={register}
                    editable={false}
                  />
                  {session?.role !== 'SUPER_ADMIN' && (
                    <div className="w-full col-span-2 mt-6">
                      <h3 className="text-lg font-semibold text-gray-900">
                        Télécharger le Specimen de chèque
                      </h3>

                      {/* Upload new PDF */}
                      <label className="inline-flex items-center gap-2 px-4 py-2 bg-green-600 text-gray-700 rounded-lg cursor-pointer hover:bg-green-700 transition-colors w-fit">
                        📤 télécharger le spécimen de chèque
                        <input
                          type="file"
                          accept=".pdf"
                          onChange={handleupdateAccountSpecimenLink}
                          className="hidden"
                        />
                      </label>
                      {/* Download existing PDF if it exists */}
                      {profile?.SpecimenLink && (
                        <a
                          href={profile?.SpecimenLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          download
                          className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 text-gray-700 rounded-lg hover:bg-blue-700 transition-colors w-fit"
                        >
                          📄 Télécharger le Specimen de chèque
                        </a>
                      )}
                    </div>
                  )}

                  {/* {session?.role !== "SUPER_ADMIN" && (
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
                                                            {...register("permisDeTravail")}
                                                            className="mt-2 block w-full text-sm border border-gray-300 rounded p-2"
                                                        />
                                                    </div>
                                                )}
                                            </div>
                                        </div>
                                    )} */}
                </div>

                <div className="w-full flex flex-col lg:flex-row items-center lg:justify-start flex-center">
                  <button
                    disabled={isPending}
                    className={`flex items-center mt-4 justify-center cursor-pointer gap-2 py-3 rounded-[10px] w-[250px] text-white ${
                      isPending ? 'bg-primary-300' : 'bg-primary-500'
                    }`}
                  >
                    <Download className="[&>path]:stroke-[#fff]" />

                    <span>{isPending ? 'Sauvegarde...' : 'Sauvegarder'}</span>
                  </button>
                  <button
                    onClick={(e) => {
                      e.preventDefault()
                      setPasswordUpadate(true)
                    }}
                    className={`flex ml-5 items-center mt-4 justify-center cursor-pointer gap-2 py-3 rounded-[10px] w-[250px] text-white bg-red`}
                  >
                    <span>Mettre à jour le mot de passe</span>
                  </button>
                </div>

                <div className="w-full flex items-center justify-start"></div>
              </form>
            </div>
          ) : isSelected === 'entreprise' ? (
            <div className="mb-6 space-y-3">
              <h3 className="text-lg font-semibold text-gray-900">
                Charte de pourboire
              </h3>
              <p className="text-sm text-gray-700">
                Veuillez téléverser la charte de pourboire{' '}
                <strong>(format PDF)</strong> de votre restaurant. Ce document
                sera consultable depuis la vue restaurant.
              </p>

              {/* Download existing PDF if it exists */}
              {profile.enterprise?.tipPolicyUrl && (
                <a
                  href={profile.enterprise.tipPolicyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  download
                  className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 text-gray-700 rounded-lg hover:bg-blue-700 transition-colors w-fit"
                >
                  📄 Télécharger la charte existante
                </a>
              )}

              {/* Upload new PDF */}
              <label className="inline-flex items-center gap-2 px-4 py-2 bg-green-600 text-gray-700 rounded-lg cursor-pointer hover:bg-green-700 transition-colors w-fit">
                📤 Télécharger une nouvelle charte
                <input
                  type="file"
                  accept=".pdf"
                  onChange={handleFileChange}
                  className="hidden"
                />
              </label>

              {/* Show selected file name */}
              {selectedFile && (
                <p className="text-sm text-gray-600">
                  Fichier sélectionné :{' '}
                  <span className="font-medium">{selectedFile.name}</span>
                </p>
              )}
            </div>
          ) : (
            <div className="w-full lg:w-3/4 flex flex-col items-start rounded-2xl bg-white py-8 px-6 gap-4">
              {/* {list.map((item, i) => (
                                <div key={i} className="w-full flex items-center justify-between">
                                    <span className="text-lg font-Nunito font-semibold">
                                        {item}
                                    </span>
                                    <Toggel />
                                </div>
                            ))} */}
              <SimpleInput
                title=" Identifiant utilisateur sur 7shifts"
                value={sevenshiftUserId}
                onChange={(e: any) => setSevenshiftUserId(e.target.value)}
                name=" Identifiant utilisateur sur 7shifts"
                placeholder="123456789"
                register={register}
                defaultValue={profile?.sevenshiftUserId ?? ''}
                editable={true}
              />
              {/* <SimpleInput
                                title="7Shifts API Key"
                                value={sevenshift}
                                onChange={(e: any) => setSevenshift(e.target.value)}
                                name="7Shifts API Key"
                                placeholder="123456789"
                                register={register}
                                defaultValue={profile?.enterprise?.sevenshift ?? ""}
                                editable={true}
                            /> */}
              <div className="w-full flex items-center justify-end">
                <button
                  onClick={onSubmit}
                  className="flex items-center mt-4 justify-center cursor-pointer  gap-2 py-3 rounded-[10px] w-[250px]  bg-primary-500 text-white"
                >
                  <Download className="[&>path]:stroke-[#fff]" />
                  <span>Sauvegarder</span>
                </button>
              </div>
              <div className="mb-4">
                <p className="font-semibold mb-1">
                  🙋‍♂️ Comment trouver votre User ID depuis le tableau de bord
                  7shifts :
                </p>
                <ul className="list-disc list-inside space-y-1">
                  <li>
                    Connectez-vous à votre tableau de bord&nbsp;
                    <a
                      href="https://app.7shifts.com/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-700 underline"
                    >
                      7shifts
                    </a>
                    .
                  </li>
                  <li>
                    Cliquez en haut à droite sur votre nom ou votre photo de
                    profil, puis sur <strong>"My Account"</strong> ou{' '}
                    <strong>"Mon compte"</strong>.
                  </li>
                  <li>
                    Regardez l’URL de la page une fois que vous êtes dans votre
                    profil. Elle ressemblera à :
                    <br />
                    <code className="bg-white px-2 py-0.5 rounded block mt-1 text-gray-800">
                      https://app.7shifts.com/user/<strong>987654</strong>
                      /edit
                    </code>
                  </li>
                  <li>
                    Le numéro dans l’URL est votre <strong>User ID</strong>.
                  </li>
                </ul>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default Page
