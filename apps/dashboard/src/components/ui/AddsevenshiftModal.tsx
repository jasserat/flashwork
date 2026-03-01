'use client'
import { axiosUpdateSevenShifts } from '@repo/api'
import { useMutation } from '@tanstack/react-query'
import { useParams } from 'next/navigation'
import { useCallback, useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import { toast } from 'react-hot-toast'
import Logo from '../../assets/icons/Logo'
import SimpleBtn from './buttons/SimpleBtn'

type AddDocInterface = {
  setIsOpen: (value: boolean) => void
  isOpen: boolean
  enterpriseId: string
  tokensevenshifts?: string
  compId?: string
}

type FormValues = {
  token: string
}

const AddsevenshiftModal = ({
  isOpen,
  setIsOpen,
  enterpriseId,
  tokensevenshifts,
  compId,
}: AddDocInterface) => {
  const closeModal = useCallback(() => {
    setIsOpen(false)
    reset()
  }, [setIsOpen])

  const params = useParams()
  const accountId = params?.id as string
  const [loading, setLoading] = useState(false)
  const [sevenshift, setSevenshift] = useState('')
  const [companyId, setCompanyId] = useState('')

  const { register, handleSubmit, reset } = useForm<FormValues>({
    defaultValues: {
      token: '',
    },
  })

  const { mutate, isPending } = useMutation({
    mutationKey: ['submit7shiftsToken'],
    mutationFn: axiosUpdateSevenShifts,
    onSuccess: (data) => {
      //@ts-ignore
      toast.success(data?.data?.msg || 'Token enregistré avec succès !')
      reset()
      setIsOpen(false)
    },
    onError: () => toast.error('Échec de l’enregistrement du token'),
  })

  const onSubmit = () => {
    if (!sevenshift.trim()) {
      toast.error('Veuillez entrer un token.')
      return
    }
    mutate({
      sevenShift: sevenshift,
      enterpriseId: enterpriseId,
      companyId: companyId,
    })
  }

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') closeModal()
    }
    if (isOpen) {
      document.addEventListener('keydown', handleKeyDown)
    }
    return () => {
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [isOpen, closeModal])

  useEffect(() => {
    if (tokensevenshifts) {
      setSevenshift(tokensevenshifts)
    }
    if (compId) {
      setCompanyId(compId)
    }
  }, [tokensevenshifts, compId])

  return (
    <div className="z-50">
      {isOpen && (
        <>
          <div className="fixed z-[99999] inset-0 bg-[#27A376] bg-opacity-40 blur-2xl" />
          <div className="fixed top-0 right-0 left-0 z-[9999999] flex justify-center items-center w-full h-[calc(100%-1rem)] max-h-full overflow-y-auto overflow-x-hidden">
            <div className="relative p-4 w-full max-w-2xl max-h-full">
              <form onSubmit={handleSubmit(onSubmit)}>
                <div className="relative bg-white flex flex-col items-center gap-6 rounded-[24px] px-7 py-6 shadow">
                  <div className="flex items-center justify-center">
                    <Logo />
                  </div>
                  <div className="w-full mt-2 bg-blue-50 border border-blue-200 rounded-lg p-5 text-sm text-blue-800">
                    <h3 className="font-bold text-base mb-2">
                      🔑 Obtenir votre clé API 7Shifts
                    </h3>

                    <p className="mb-2">
                      Pour connecter votre compte 7Shifts, vous devez fournir
                      une <strong>clé API</strong> et un{' '}
                      <strong>identifiant d'entreprise (Company ID)</strong>.
                    </p>

                    <div className="mb-4">
                      <p className="font-semibold mb-1">
                        📘 Étapes pour générer une clé API :
                      </p>
                      <ol className="list-decimal list-inside space-y-1">
                        <li>
                          Connectez-vous à votre tableau de bord&nbsp;
                          <a
                            href="https://app.7shifts.com/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-blue-700 underline"
                          >
                            7shifts
                          </a>{' '}
                          en tant qu’administrateur.
                        </li>
                        <li>
                          Allez dans <strong>Settings → Developer Tools</strong>
                          .
                        </li>
                        <li>
                          Cliquez sur <strong>“+ Create Access Token”</strong>.
                        </li>
                        <li>
                          Donnez un nom à votre token (ex: “Connexion
                          Flashwork”) et cliquez sur <strong>Create</strong>.
                        </li>
                        <li>
                          Copiez la clé générée et collez-la dans le champ{' '}
                          <strong>7Shifts API Key</strong> ci-dessus.
                        </li>
                      </ol>
                    </div>

                    <div className="mb-4">
                      <p className="font-semibold mb-1">
                        🏢 Comment trouver votre Company ID :
                      </p>
                      <ul className="list-disc list-inside space-y-1">
                        <li>
                          Si vous avez accès à l’API, appelez&nbsp;
                          <code className="bg-white px-1 py-0.5 rounded text-gray-800">
                            /v2/companies
                          </code>
                          &nbsp;avec votre clé API.
                        </li>
                        <li>
                          Ou regardez l’URL lorsque vous êtes connecté à 7shifts
                          :
                          <br />
                          <code className="bg-white px-2 py-0.5 rounded block mt-1 text-gray-800">
                            https://app.7shifts.com/company/
                            <strong>123456</strong>/...
                          </code>
                        </li>
                        <li>
                          Vous pouvez aussi le demander à un administrateur
                          principal 7shifts.
                        </li>
                      </ul>
                    </div>

                    <p className="mt-3">
                      📄 Guide officiel :{' '}
                      <a
                        href="https://kb.7shifts.com/hc/en-us/articles/8150346086163-How-To-Generate-an-Access-Token"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-700 underline font-semibold"
                      >
                        How To Generate an Access Token
                      </a>
                    </p>

                    <p>
                      📘 Documentation API :{' '}
                      <a
                        href="https://developers.7shifts.com/v2.2023.0401/reference/intro"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-700 underline font-semibold"
                      >
                        7shifts Developer Docs
                      </a>
                    </p>
                  </div>
                  <div className="w-full flex flex-col items-center justify-center gap-4">
                    <label className="w-full text-sm font-semibold">
                      Identifiant de l'entreprise
                    </label>
                    <input
                      value={companyId}
                      onChange={(e) => setCompanyId(e.target.value)}
                      type="text"
                      className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#27A376]"
                      placeholder="Identifiant de l'entreprise"
                    />
                  </div>
                  <div className="w-full flex flex-col items-center justify-center gap-4">
                    <label className="w-full text-sm font-semibold">
                      7shifts Token
                    </label>
                    <input
                      value={sevenshift}
                      onChange={(e) => setSevenshift(e.target.value)}
                      type="text"
                      className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#27A376]"
                      placeholder="Entrez le token ici..."
                    />
                  </div>

                  <div className="flex flex-col lg:flex-row items-center justify-center gap-4">
                    <SimpleBtn
                      onClick={closeModal}
                      title="Annuler"
                      style="grey"
                    />
                    <SimpleBtn
                      style="black"
                      title={isPending ? 'Enregistrement...' : 'Enregistrer'}
                      type="submit"
                    />
                  </div>
                </div>
              </form>
            </div>
          </div>
        </>
      )}
    </div>
  )
}

export default AddsevenshiftModal
