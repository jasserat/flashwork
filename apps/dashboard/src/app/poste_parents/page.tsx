'use client'

import { MainButton } from '@/components/ui/components/buttons/main'
import SimpleInput from '@/components/ui/components/inputs/SimpleInput'
import { MainTable } from '@/components/ui/components/tables/main'
import { TitleWithLinks } from '@/components/ui/components/titles/withLinks'
import { useAuthStore } from '@/zustand/auth'
import {
  axiosAddTemplateToPosteParent,
  axiosCreatePosteParent,
  axiosDeletePosteParent,
  axiosListDocumentTemplates,
  axiosListPosteParentsFull,
  axiosRemoveTemplateFromPosteParent,
  axiosUpdatePosteParent,
} from '@repo/api'
import { useMutation } from '@tanstack/react-query'
import cn from 'classnames'
import { useEffect, useMemo, useState } from 'react'
import toast from 'react-hot-toast'

export default function Page() {
  const { session } = useAuthStore()
  const canEdit = session?.role === 'SUPER_ADMIN'

  const [parents, setParents] = useState<any[]>([])
  const [templates, setTemplates] = useState<any[]>([])
  const [selected, setSelected] = useState<any | null>(null)

  const [name, setName] = useState('')
  const [desc, setDesc] = useState('')

  const { mutate: loadParents, isPending: loading } = useMutation({
    mutationKey: ['posteParentsFull'],
    mutationFn: () => axiosListPosteParentsFull(),
    onSuccess: (res) => setParents(res?.data?.result ?? []),
    onError: (e: any) => toast.error(e?.message ?? 'Erreur chargement'),
  })

  const { mutate: loadTemplates } = useMutation({
    mutationKey: ['docTemplates'],
    mutationFn: () => axiosListDocumentTemplates(),
    onSuccess: (res) => setTemplates(res?.data?.result ?? []),
  })

  useEffect(() => {
    loadParents()
    loadTemplates()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const { mutate: saveParent, isPending: saving } = useMutation({
    mutationKey: ['savePosteParent'],
    mutationFn: async () => {
      const payload: any = { name: name.trim(), description: desc.trim() || undefined }
      if (selected?.id) return axiosUpdatePosteParent(selected.id, payload)
      return axiosCreatePosteParent(payload)
    },
    onSuccess: () => {
      toast.success('Snapshot enregistrÃÂ©')
      setSelected(null)
      setName('')
      setDesc('')
      loadParents()
    },
    onError: (e: any) => toast.error(e?.message ?? 'Erreur'),
  })

  const { mutate: delParent } = useMutation({
    mutationKey: ['deletePosteParent'],
    mutationFn: (id: string) => axiosDeletePosteParent(id),
    onSuccess: () => {
      toast.success('Snapshot supprimÃÂ©')
      if (selected?.id) setSelected(null)
      loadParents()
    },
    onError: (e: any) => toast.error(e?.message ?? 'Erreur suppression'),
  })

  const { mutate: addTemplate } = useMutation({
    mutationKey: ['addTemplateToParent'],
    mutationFn: async ({ parentId, templateId }: { parentId: string; templateId: string }) => {
      return axiosAddTemplateToPosteParent(parentId, { templateId, required: true, order: 0 })
    },
    onSuccess: () => {
      toast.success('Document ajoutÃÂ© au snapshot')
      loadParents()
    },
    onError: (e: any) => toast.error(e?.message ?? 'Erreur ajout'),
  })

  const { mutate: removeTemplate } = useMutation({
    mutationKey: ['removeTemplateFromParent'],
    mutationFn: async ({ parentId, linkId }: { parentId: string; linkId: string }) => {
      return axiosRemoveTemplateFromPosteParent(parentId, linkId)
    },
    onSuccess: () => {
      toast.success('Document retirÃÂ©')
      loadParents()
    },
    onError: (e: any) => toast.error(e?.message ?? 'Erreur'),
  })

  // const { mutate: toggleRequired } = useMutation({
  //   mutationKey: ['toggleRequired'],
  //   mutationFn: async ({ parentId, linkId, required }: any) => {
  //     return axiosUpdatePosteParentTemplateLink(parentId, linkId, { required })
  //   },
  //   onSuccess: () => loadParents(),
  // })

  const rows = useMemo(() => {
    return (parents ?? []).map((p) => ({
      id: p.id,
      cells: [
        { content: <span className={cn('font-bold')}>{p.name}</span> },
        { content: <span className={cn('text-grey-scale-700')}>{p.description ?? '-'}</span> },
        { content: <span>{(p.postes ?? []).length}</span> },
        { content: <span>{(p.documents ?? []).length}</span> },
        {
          content: (
            <div className={cn('flex gap-2 justify-end')}>
              <MainButton
                size='sm'
                color='white'
                onClick={() => {
                  setSelected(p)
                  setName(p.name ?? '')
                  setDesc(p.description ?? '')
                }}
              >
                Ouvrir
              </MainButton>
              <MainButton size='sm' color='white' disabled={!canEdit} onClick={() => delParent(p.id)}>
                Supprimer
              </MainButton>
            </div>
          ),
        },
      ],
    }))
  }, [parents, canEdit, delParent])

  const selectedParent = useMemo(() => {
    if (!selected?.id) return null
    return parents.find((p) => p.id === selected.id) ?? null
  }, [parents, selected])

  return (
    <div className={cn('p-8 h-full', 'bg-grey-scale-50')}>
      <div className='bg-white py-10 px-8 rounded-[16px]'>
        <TitleWithLinks
          containerClassName={cn('mb-10')}
          links={[
            { href: '#', label: 'FlashWork' },
            { href: '#', label: 'Poste Parents' },
          ]}
          title='Poste Parents (Snapshots)'
        />

        <div className='grid grid-cols-1 lg:grid-cols-3 gap-6'>
          <div className='lg:col-span-2'>
            <MainTable
              has_checkbox={false}
              heading={{
                cells: [
                  { name: 'Nom', tdWidth: '30%' },
                  { name: 'Description', tdWidth: '40%' },
                  { name: '# Postes', tdWidth: '10%' },
                  { name: '# Docs', tdWidth: '10%' },
                  { name: '', tdWidth: '10%' },
                ],
              }}
              body={{ data: rows }}
            />
            <div className='mt-3'>
              <MainButton color='white' onClick={() => loadParents()} disabled={loading}>
                RafraÃÂ®chir
              </MainButton>
            </div>
          </div>

          <div className='border border-grey-scale-100 rounded-[16px] p-5'>
            <h3 className='H4 font-bold mb-3'>{selectedParent ? 'Modifier snapshot' : 'Ajouter snapshot'}</h3>

            <SimpleInput label='Nom' value={name} onChange={(e: any) => setName(e.target.value)} placeholder={''} />
            <div className='mt-3'>
              <SimpleInput
                label='Description'
                value={desc}
                onChange={(e: any) => setDesc(e.target.value)}
                placeholder='Optionnel'
              />
            </div>

            <MainButton
              className='mt-5 w-full justify-center'
              disabled={!canEdit || saving || !name.trim()}
              onClick={() => saveParent()}
            >
              {selectedParent ? 'Enregistrer' : 'Ajouter'}
            </MainButton>

            {selectedParent && (
              <MainButton
                className='mt-3 w-full justify-center'
                color='white'
                onClick={() => {
                  setSelected(null)
                  setName('')
                  setDesc('')
                }}
              >
                Fermer
              </MainButton>
            )}

            {!canEdit && (
              <p className='text-grey-scale-500 text-xs mt-3'>Super-Admin requis pour crÃÂ©er/modifier/supprimer.</p>
            )}

            {selectedParent && (
              <div className='mt-6'>
                <h4 className='B-L font-bold mb-2'>Documents du snapshot</h4>

                <div className='flex gap-2 mb-3'>
                  <select
                    className='w-full border border-grey-scale-200 rounded-[10px] px-3 py-3'
                    disabled={!canEdit}
                    defaultValue=''
                    onChange={(e) => {
                      const templateId = e.target.value
                      if (!templateId) return
                      addTemplate({ parentId: selectedParent.id, templateId })
                      e.currentTarget.value = ''
                    }}
                  >
                    <option value=''>+ Ajouter un document</option>
                    {templates.map((t) => (
                      <option key={t.id} value={t.id}>
                        {t.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div className='space-y-2'>
                  {(selectedParent.documents ?? []).map((d: any) => (
                    <div
                      key={d.id}
                      className='flex items-center justify-between border border-grey-scale-100 rounded-[12px] px-3 py-2'
                    >
                      <div className='flex flex-col'>
                        <span className='font-semibold'>{d.template?.name ?? 'Document'}</span>
                        <span className='text-xs text-grey-scale-500'>{d.template?.type ?? ''}</span>
                      </div>

                      <div className='flex items-center gap-2'>
                        <label className='text-xs text-grey-scale-600 flex items-center gap-2'>
                          <input
                            type='checkbox'
                            checked={!!d.required}
                            onChange={(e) =>
                              console.log('toggle required', e.target.checked)
                              // toggleRequired({
                              //   parentId: selectedParent.id,
                              //   linkId: d.id,
                              //   required: e.target.checked,
                              // })
                            }
                            disabled={!canEdit}
                          />
                          Requis
                        </label>
                        <MainButton
                          size='sm'
                          color='white'
                          disabled={!canEdit}
                          onClick={() => removeTemplate({ parentId: selectedParent.id, linkId: d.id })}
                        >
                          Retirer
                        </MainButton>
                      </div>
                    </div>
                  ))}

                  {(selectedParent.documents ?? []).length === 0 && (
                    <div className='text-grey-scale-500 text-sm'>Aucun document configurÃÂ©.</div>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
