'use client'

import { useCallback, useEffect, useMemo, useState } from 'react'
import toast from 'react-hot-toast'

import Logo from '@/assets/icons/Logo'
import SimpleBtn from '@/components/ui/buttons/SimpleBtn'
import { MainButton } from '@/components/ui/components/buttons/main'
import { axiosCountUsersByPoste, axiosDeletePoste, axiosTransferUsersToPoste } from '@repo/api'

type PosteLite = { id: string; code: string; description?: string | null }

type Props = {
  isOpen: boolean
  setIsOpen: (v: boolean) => void
  poste: PosteLite | null
  postes: PosteLite[]
  canEdit?: boolean
  onDeleted?: () => void
}

export default function DeletePosteModal({ isOpen, setIsOpen, poste, postes, canEdit = false, onDeleted }: Props) {
  const [loading, setLoading] = useState(false)
  const [count, setCount] = useState<number | null>(null)
  const [toPosteId, setToPosteId] = useState<string>('')

  const close = useCallback(() => {
    setIsOpen(false)
    setLoading(false)
    setCount(null)
    setToPosteId('')
  }, [setIsOpen])

  useEffect(() => {
    if (!isOpen || !poste?.id) return
    let mounted = true
    axiosCountUsersByPoste(poste.id)
      .then((r) => {
        if (!mounted) return
        setCount(r?.data?.result ?? 0)
      })
      .catch(() => {
        if (!mounted) return
        setCount(null)
      })
    return () => {
      mounted = false
    }
  }, [isOpen, poste?.id])

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close()
    }
    if (isOpen) document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [isOpen, close])

  const replacementOptions = useMemo(() => {
    const pid = poste?.id
    return (postes ?? []).filter((p) => p.id !== pid)
  }, [postes, poste?.id])

  const requireTransfer = (count ?? 0) > 0

  const onConfirm = async () => {
    if (!poste?.id) return
    if (!canEdit) {
      toast.error('Super-Admin requis')
      return
    }

    try {
      setLoading(true)

      if (requireTransfer) {
        if (!toPosteId) {
          toast.error('Veuillez choisir un poste de remplacement')
          return
        }
        await axiosTransferUsersToPoste(poste.id, toPosteId)
      }

      await axiosDeletePoste(poste.id)
      toast.success('Poste supprimé')
      close()
      onDeleted?.()
    } catch (e: any) {
      const msg = e?.response?.data?.message ?? e?.message ?? 'Erreur suppression'
      toast.error(msg)
    } finally {
      setLoading(false)
    }
  }

  if (!isOpen) return null

  return (
    <div className='z-50'>
      <div className='fixed z-[99999] inset-0 bg-[#27A376] bg-opacity-40 blur-2xl' />
      <div className='fixed top-0 right-0 left-0 z-[9999999] flex justify-center items-center w-full h-[calc(100%-1rem)] max-h-full overflow-y-auto overflow-x-hidden'>
        <div className='relative p-4 w-full max-w-2xl max-h-full'>
          <div className='relative bg-white flex flex-col items-center gap-6 rounded-[24px] px-7 py-6 shadow 0'>
            <div className='flex items-center justify-center'>
              <Logo />
            </div>

            <div className='w-full flex flex-col items-center justify-center gap-2'>
              <h4 className='text-base font-bold font-Nunito'>Supprimer le poste</h4>
              <p className='text-xs font-medium font-Nunito text-grey-scale-500 text-center'>
                Vous êtes sur le point de supprimer <span className='font-bold'>{poste?.code}</span>.
              </p>
            </div>

            <div className='w-full rounded-[16px] border border-grey-scale-100 p-4'>
              <p className='text-sm text-grey-scale-700'>
                <span className='font-bold'>Impact :</span>{' '}
                {count === null ? 'Vérification…' : `${count} utilisateur(s) assigné(s) à ce poste.`}
              </p>

              {requireTransfer && (
                <div className='mt-4'>
                  <p className='text-xs text-grey-scale-500'>
                    Avant la suppression, vous devez transférer ces utilisateurs vers un autre poste.
                  </p>

                  <label className='B-S font-semibold text-grey-scale-700 mt-3 block'>Poste de remplacement</label>
                  <select
                    className='mt-2 w-full border border-grey-scale-200 rounded-[10px] px-3 py-3'
                    value={toPosteId}
                    onChange={(e) => setToPosteId(e.target.value)}
                    disabled={!canEdit || loading}
                  >
                    <option value=''>— Sélectionner —</option>
                    {replacementOptions.map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.code} — {p.description ?? ''}
                      </option>
                    ))}
                  </select>
                </div>
              )}
            </div>

            <div className='flex flex-col lg:flex-row items-center justify-center gap-4'>
              <SimpleBtn onClick={close} title='Annuler' style='grey' />
              <MainButton
                className='w-[200px] justify-center'
                disabled={!canEdit || loading || (requireTransfer && !toPosteId)}
                onClick={onConfirm}
              >
                {loading ? 'Suppression…' : requireTransfer ? 'Transférer & supprimer' : 'Supprimer'}
              </MainButton>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
