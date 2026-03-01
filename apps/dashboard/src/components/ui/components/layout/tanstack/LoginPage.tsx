'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import { useMutation } from '@tanstack/react-query'
import Image, { StaticImageData } from 'next/image'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import toast from 'react-hot-toast'
import logo from '@/assets/images/logo.png'

import Exlamation from '@/assets/icons/components/Exlamation'
import UpArrowIcon from '@/assets/icons/components/UpArrowIcon'
import { MainButton } from '../../buttons/main'
import SimpleInput from '../../inputs/SimpleInput'

import { useAuthStore } from '@/zustand/auth'
import {
  axiosConfirmLogin,
  axiosGetSession,
  axiosLogin,
  axiosUpdatePasswordService,
  axiosupdatePasswordMail,
} from '@repo/api'
import { TLoginAccount, ZLoginAccount } from '@repo/types'

type TProps = {
  src: string | StaticImageData
}

const LoginPage = ({ src }: TProps) => {
  const [ephemeralToken, setEphemeralToken] = useState('')
  const [isWaitingFor2FA, setIsWaitingFor2FA] = useState(false)
  const [isForgotPassword, setIsForgotPassword] = useState(false)
  const [codeInputs, setCodeInputs] = useState(['', '', ''])
  const [loading, setLoading] = useState(false)
  const [sentCode, setSentCode] = useState('') // generated code
  const [emailForgot, setEmailForgot] = useState('') // store for reuse
  const [codeVerified, setCodeVerified] = useState(false) // check if correct code entered

  const { setSession, setAccount } = useAuthStore()

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<TLoginAccount>({
    resolver: zodResolver(ZLoginAccount),
  })

  const {
    register: registerForgot,
    handleSubmit: handleForgotSubmit,
    formState: { errors: forgotErrors },
  } = useForm<{ email: string }>()

  const {
    register: registerReset,
    handleSubmit: handleResetSubmit,
    formState: { errors: resetErrors },
  } = useForm<{ password: string; confirmPassword: string }>()

  // Login
  const { mutate: loginMutate } = useMutation({
    mutationFn: axiosLogin,
    onSuccess: (data: any) => {
      toast.success('Code envoyé à votre adresse email.')
      setEphemeralToken(data.data.result.token)
      setIsWaitingFor2FA(true)
    },
    onError: (err: any) => {
      toast.error(err?.msg || 'Identifiants invalides.')
    },
  })

  // Confirm 2FA Code
  const { mutate: confirm2FAMutate } = useMutation({
    mutationFn: axiosConfirmLogin,
    onSuccess: async (data) => {
      toast.success('Connexion réussie.')
      if (!data.data.result) {
        setAccount(data.data.result)
      }
      await getSession()
    },
    onError: (err: any) => {
      toast.error(err?.msg || 'Code invalide.')
    },
  })

  // Forgot Password (Send email)
  const { mutate: forgotPasswordMutate } = useMutation({
    mutationFn: axiosupdatePasswordMail,
    onSuccess: () => {
      toast.success('Code envoyé à votre email.')
    },
    onError: (err: any) => {
      toast.error(err?.msg || "Erreur lors de l'envoi de l'email.")
    },
  })

  // Reset Password
  const { mutate: resetPasswordMutate } = useMutation({
    mutationFn: axiosUpdatePasswordService,
    onSuccess: () => {
      toast.success('Mot de passe mis à jour !')
      setIsForgotPassword(false)
      setCodeVerified(false)
    },
    onError: (err: any) => {
      toast.error(err?.msg || 'Erreur lors de la mise à jour.')
    },
  })

  // Get session
  const getSession = async () => {
    const response = await axiosGetSession()
    setSession(response.data.result)
  }

  const onSubmit = (data: TLoginAccount) => {
    setLoading(true)
    loginMutate(data)
    setLoading(false)
  }

  const handleCodeChange = (index: number, value: string) => {
    const clean = value.replace(/\D/, '').slice(0, 1)
    const updated = [...codeInputs]
    updated[index] = clean
    setCodeInputs(updated)

    if (clean && index < 2) {
      const next = document.getElementById(`code-input-${index + 1}`)
      next?.focus()
    }

    if (updated.every((c) => c)) {
      confirm2FAMutate({ code: updated.join(''), token: ephemeralToken })
    }
  }

  const onForgotPasswordSubmit = ({ email }: { email: string }) => {
    const generatedCode = Math.floor(100 + Math.random() * 900).toString() // 3-digit
    setSentCode(generatedCode)
    setEmailForgot(email)
    forgotPasswordMutate({ email, code: generatedCode })
  }

  const onResetPasswordSubmit = ({
    password,
    confirmPassword,
  }: {
    password: string
    confirmPassword: string
  }) => {
    if (password !== confirmPassword) {
      toast.error('Les mots de passe ne correspondent pas.')
      return
    }
    //@ts-ignore
    resetPasswordMutate({ email: emailForgot, new_password: password })
  }

  return (
    <main className="w-screen h-screen flex bg-white overflow-hidden">
      <div className="w-full lg:w-1/2 flex flex-col justify-center items-center">
        <form
          onSubmit={
            isForgotPassword
              ? codeVerified
                ? handleResetSubmit(onResetPasswordSubmit)
                : handleForgotSubmit(onForgotPasswordSubmit)
              : handleSubmit(onSubmit)
          }
          className="w-full lg:w-1/2 flex flex-col items-center lg:items-start gap-8 px-4 lg:px-0"
        >
          <Image src={logo} alt="Logo" className="w-20" />
          <h3 className="text-grey-scale-900 font-bold text-center lg:text-start text-xl lg:text-3xl">
            Gérez vos employés facilement dès maintenant !
          </h3>

          {isForgotPassword ? (
            <>
              {!codeVerified ? (
                <>
                  <SimpleInput
                    name="email"
                    placeholder="exemple@gmail.com"
                    register={registerForgot}
                    title="Adresse courriel"
                  />
                  <MainButton type="submit" size="lg">
                    Envoyer le code
                  </MainButton>

                  {sentCode && (
                    <div className="w-full flex flex-col items-center gap-4">
                      <p className="text-center text-sm">
                        Entrez le code reçu par email :
                      </p>
                      <div className="flex gap-3">
                        {[0, 1, 2].map((i) => (
                          <input
                            key={i}
                            maxLength={1}
                            onChange={(e) => {
                              const v = e.target.value
                              if (
                                v === sentCode[i] &&
                                i === 2 &&
                                e.target.value
                              ) {
                                setCodeVerified(true)
                              }
                            }}
                            className="w-12 h-12 text-center text-lg border border-gray-300 rounded"
                          />
                        ))}
                      </div>
                    </div>
                  )}
                </>
              ) : (
                <>
                  <SimpleInput
                    name="password"
                    type="password"
                    placeholder="Nouveau mot de passe"
                    register={registerReset}
                    title="Mot de passe"
                  />
                  <SimpleInput
                    name="confirmPassword"
                    type="password"
                    placeholder="Confirmer mot de passe"
                    register={registerReset}
                    title="Confirmation"
                  />
                  <MainButton type="submit" size="lg">
                    Réinitialiser
                  </MainButton>
                </>
              )}
              <button
                type="button"
                className="text-sm text-primary-500 underline"
                onClick={() => {
                  setIsForgotPassword(false)
                  setCodeInputs(['', '', ''])
                  setCodeVerified(false)
                }}
              >
                Retour à la connexion
              </button>
            </>
          ) : !isWaitingFor2FA ? (
            <>
              <SimpleInput
                name="email"
                placeholder="exemple@gmail.com"
                register={register}
                title="Adresse courriel"
              />
              <SimpleInput
                name="password"
                type="password"
                placeholder="********"
                register={register}
                title="Mot de passe"
              />
              <button
                type="button"
                className="text-sm text-primary-500 underline self-end"
                onClick={() => setIsForgotPassword(true)}
              >
                Mot de passe oublié ?
              </button>
              <MainButton type="submit" size="lg">
                {loading ? 'Connexion...' : 'Connexion'}
              </MainButton>
            </>
          ) : (
            <div className="w-full flex flex-col items-center gap-4">
              <p className="text-center font-medium">
                Veuillez entrer le code envoyé à votre email :
              </p>
              <div className="flex gap-3">
                {codeInputs.map((val, idx) => (
                  <input
                    key={idx}
                    id={`code-input-${idx}`}
                    value={val}
                    onChange={(e) => handleCodeChange(idx, e.target.value)}
                    className="w-12 h-12 text-center text-lg border border-gray-300 rounded"
                  />
                ))}
              </div>
            </div>
          )}

          <div className="w-full flex items-center gap-1 relative">
            <UpArrowIcon className="absolute top-0 -right-28" />
            <Exlamation className="w-5 h-5" />
            <p className="text-xs text-[#687588]">
              En cliquant sur le bouton "Connexion", vous acceptez nos{' '}
              <span className="text-primary-500 font-bold">
                termes et conditions d'utilisation.
              </span>
            </p>
          </div>
        </form>
      </div>

      <div className="w-1/2 h-screen hidden lg:flex flex-col justify-start py-20 items-center bg-primary-500">
        <div className="w-full lg:w-1/2 flex flex-col items-start gap-14">
          <div className="flex flex-col items-center gap-4">
            <h2 className="font-bold text-4xl text-white text-center">
              Donnons du pouvoir à vos employés dès aujourd'hui.
            </h2>
            <p className="text-lg text-white font-normal text-center">
              Ici pour vous aider à gérer vos employés plus facilement
            </p>
          </div>
          <div className="relative w-full">
            <Image
              src={src}
              alt="illustration"
              className="absolute top-0 -left-20 min-w-[1000px] max-h-[725px]"
            />
          </div>
        </div>
      </div>
    </main>
  )
}

export default LoginPage
