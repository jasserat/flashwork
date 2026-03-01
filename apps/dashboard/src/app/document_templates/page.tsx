'use client'

import { MainButton } from '@/components/ui/components/buttons/main'
import SimpleInput from '@/components/ui/components/inputs/SimpleInput'
import { MainTable } from '@/components/ui/components/tables/main'
import { TitleWithLinks } from '@/components/ui/components/titles/withLinks'
import { useAuthStore } from '@/zustand/auth'
import {
  axiosCreateDocumentTemplate,
  axiosDeleteDocumentTemplate,
  axiosListDocumentTemplates,
  axiosUpdateDocumentTemplate,
} from '@repo/api'
import { useMutation } from '@tanstack/react-query'
import cn from 'classnames'
import { useEffect, useMemo, useState } from 'react'
import toast from 'react-hot-toast'

type Form = {
  name: string
  description?: string
  url?: string
  language?: string
  type?: string
}

export default function Page() {
  const { session } = useAuthStore()
  const canEdit = session?.role === 'SUPER_ADMIN'

  const [items, setItems] = useState<any[]>([])
  const [editing, setEditing] = useState<any | null>(null)
  const [search, setSearch] = useState('')
  const [form, setForm] = useState<Form>({ name: '', description: '', url: '' })

  const { mutate: load, isPending: loading } = useMutation({
    mutationKey: ['docTemplates', search],
    mutationFn: () => axiosListDocumentTemplates({ search }),
    onSuccess: (res) => setItems(res?.data?.result ?? []),
    onError: (e: any) => toast.error(e?.message ?? 'Erreur chargement'),
  })

  useEffect(() => {
    load()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const { mutate: save, isPending: saving } = useMutation({
    mutationKey: ['saveDocTemplate'],
    mutationFn: async () => {
      const payload: any = {
        name: form.name.trim(),
        description: form.description?.trim() || undefined,
        url: form.url?.trim() || undefined,
        language: form.language || undefined,
        type: form.type || undefined,
      }
      if (editing?.id) return axiosUpdateDocumentTemplate(editing.id, payload)
      return axiosCreateDocumentTemplate(payload)
    },
    onSuccess: () => {
      toast.success('Template enregistrÃ©')
      setEditing(null)
      setForm({ name: '', description: '', url: '' })
      load()
    },
    onError: (e: any) => toast.error(e?.message ?? 'Erreur enregistrement'),
  })

  const { mutate: del } = useMutation({
    mutationKey: ['deleteDocTemplate'],
    mutationFn: (id: string) => axiosDeleteDocumentTemplate(id),
    onSuccess: () => {
      toast.success('Template supprimÃ©')
      load()
    },
    onError: (e: any) => toast.error(e?.message ?? 'Erreur suppression'),
  })

  const rows = useMemo(() => {
    return (items ?? []).map((t) => ({
      id: t.id,
      cells: [
        { content: <span className={cn('font-bold')}>{t.name}</span> },
        { content: <span className={cn('text-grey-scale-700')}>{t.description ?? '-'}</span> },
        { content: <span className={cn('text-grey-scale-600')}>{t.language ?? '-'}</span> },
        { content: <span className={cn('text-grey-scale-600')}>{t.type ?? '-'}</span> },
        {
          content: (
            <div className={cn('flex gap-2 justify-end')}>
              <MainButton
                size='sm'
                color='white'
                disabled={!canEdit}
                onClick={() => {
                  setEditing(t)
                  setForm({
                    name: t.name ?? '',
                    description: t.description ?? '',
                    url: t.url ?? '',
                    language: t.language ?? '',
                    type: t.type ?? '',
                  })
                }}
              >
                Modifier
              </MainButton>
              <MainButton size='sm' color='white' disabled={!canEdit} onClick={() => del(t.id)}>
                Supprimer
              </MainButton>
            </div>
          ),
        },
      ],
    }))
  }, [items, canEdit, del])

  return (
    <div className={cn('p-8 h-full', 'bg-grey-scale-50')}>
      <div className='bg-white py-10 px-8 rounded-[16px]'>
        <TitleWithLinks
          containerClassName={cn('mb-10')}
          links={[
            { href: '#', label: 'FlashWork' },
            { href: '#', label: 'Templates documents' },
          ]}
          title='Templates de documents'
        />

        <div className='flex items-end gap-3 flex-wrap mb-8'>
          <div className='min-w-[280px]'>
            <SimpleInput
              label='Recherche'
              placeholder='Nom...'
              value={search}
              onChange={(e: any) => setSearch(e.target.value)}           />
          </div>
          <MainButton onClick={() => load()} disabled={loading}>
            Rechercher
          </MainButton>
        </div>

        <div className='grid grid-cols-1 lg:grid-cols-3 gap-6'>
          <div className='lg:col-span-2'>
            <MainTable
              has_checkbox={false}
              heading={{
                cells: [
                  { name: 'Nom', tdWidth: '25%' },
                  { name: 'Description', tdWidth: '35%' },
                  { name: 'Langue', tdWidth: '10%' },
                  { name: 'Type', tdWidth: '10%' },
                  { name: '', tdWidth: '20%' },
                ],
              }}
              body={{ data: rows }}
            />
          </div>

          <div className='border border-grey-scale-100 rounded-[16px] p-5'>
            <div className='flex items-center justify-between mb-3'>
              <h3 className='H4 font-bold'>{editing ? 'Modifier un template' : 'Ajouter un template'}</h3>
              {editing && (
                <button
                  className='text-grey-scale-500 underline'
                  onClick={() => {
                    setEditing(null)
                    setForm({ name: '', description: '', url: '' })
                  }}
                >
                  Annuler
                </button>
              )}
            </div>

            <SimpleInput
              label='Nom'
              placeholder="Contrat d'embauche"
              value={form.name}
              onChange={(e: any) => setForm((s) => ({ ...s, name: e.target.value }))}
            />
            <div className='mt-3'>
              <SimpleInput
                label='Description'
                placeholder='Optionnel'
                value={form.description ?? ''}
                onChange={(e: any) => setForm((s) => ({ ...s, description: e.target.value }))}
              />
            </div>
            <div className='mt-3'>
              <SimpleInput
                label='URL (optionnel)'
                placeholder='https://...'
                value={form.url ?? ''}
                onChange={(e: any) => setForm((s) => ({ ...s, url: e.target.value }))}
              />
            </div>
            <div className='grid grid-cols-2 gap-3 mt-3'>
              <SimpleInput
                label='Langue'
                placeholder='fr / en'
                value={form.language ?? ''}
                onChange={(e: any) => setForm((s) => ({ ...s, language: e.target.value }))}
              />
              <SimpleInput
                label='Type'
                placeholder='NDA / CONTRAT...'
                value={form.type ?? ''}
                onChange={(e: any) => setForm((s) => ({ ...s, type: e.target.value }))}
              />
            </div>

            <MainButton
              className='mt-5 w-full justify-center'
              disabled={!canEdit || saving || !form.name.trim()}
              onClick={() => save()}
            >
              {editing ? 'Enregistrer' : 'Ajouter'}
            </MainButton>

            {!canEdit && (
              <p className='text-grey-scale-500 text-xs mt-3'>Super-Admin requis pour crÃ©er/modifier/supprimer.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
