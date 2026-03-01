'use client'

import DeletePosteModal from '@/components/postes/DeletePosteModal'
import { MainButton } from '@/components/ui/components/buttons/main'
import SimpleInput from '@/components/ui/components/inputs/SimpleInput'
import { MainTable } from '@/components/ui/components/tables/main'
import { TitleWithLinks } from '@/components/ui/components/titles/withLinks'
import { useAuthStore } from '@/zustand/auth'
import {
  axiosCreatePoste,
  axiosListPosteParents,
  axiosListPostes,
  // axiosSetPosteParent,
  axiosUpdatePoste,
} from '@repo/api'
import { useMutation } from '@tanstack/react-query'
import cn from 'classnames'
import { useEffect, useMemo, useState } from 'react'
import toast from 'react-hot-toast'

type PosteInput = {
  code: string
  description: string
  div?: number | null
  serv?: number | null
  dept?: number | null
  sDept?: number | null
  parentId?: string | null
}

export default function Page() {
  const { session } = useAuthStore()
  const canEdit = session?.role === 'SUPER_ADMIN'

  const [search, setSearch] = useState('')
  const [items, setItems] = useState<any[]>([])
  const [parents, setParents] = useState<any[]>([])
  const [editing, setEditing] = useState<any | null>(null)
  const [deleteTarget, setDeleteTarget] = useState<any | null>(null)
  const [deleteOpen, setDeleteOpen] = useState(false)
  const [form, setForm] = useState<PosteInput>({
    code: '',
    description: '',
    div: 99,
    serv: 1,
    dept: 1,
    sDept: 999,
    parentId: null,
  })

  const { mutate: loadPostes, isPending: loading } = useMutation({
    mutationKey: ['postes', search],
    mutationFn: () => axiosListPostes({ search }),
    onSuccess: (res) => setItems(res?.data?.result ?? []),
    onError: (e: any) => toast.error(e?.message ?? 'Erreur chargement postes'),
  })

  const { mutate: loadParents } = useMutation({
    mutationKey: ['posteParents'],
    mutationFn: () => axiosListPosteParents(),
    onSuccess: (res) => setParents(res?.data?.result ?? []),
  })

  useEffect(() => {
    loadPostes()
    loadParents()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const { mutate: savePoste, isPending: saving } = useMutation({
    mutationKey: ['savePoste'],
    mutationFn: async () => {
      const payload: any = {
        code: form.code.trim(),
        description: form.description.trim(),
        div: form.div ?? undefined,
        serv: form.serv ?? undefined,
        dept: form.dept ?? undefined,
        sDept: form.sDept ?? undefined,
      }

      if (editing?.id) {
        const r = await axiosUpdatePoste(editing.id, payload)
        if ((form.parentId ?? null) !== (editing?.parentId ?? null)) {
          // await axiosSetPosteParent(editing.id, form.parentId ?? null)
        }
        return r
      }

      const r = await axiosCreatePoste(payload)
      const created = r?.data?.result
      if (created?.id && form.parentId) {
        // await axiosSetPosteParent(created.id, form.parentId)
      }
      return r
    },
    onSuccess: () => {
      toast.success('Poste enregistrÃ©')
      setEditing(null)
      setForm({
        code: '',
        description: '',
        div: 99,
        serv: 1,
        dept: 1,
        sDept: 999,
        parentId: null,
      })
      loadPostes()
    },
    onError: (e: any) => toast.error(e?.message ?? 'Erreur enregistrement'),
  })

  const rows = useMemo(() => {
    return (items ?? []).map((p) => ({
      id: p.id,
      cells: [
        { content: <span className={cn('font-bold')}>{p.code}</span> },
        { content: <span className={cn('text-grey-scale-700')}>{p.description}</span> },
        { content: <span>{p.div ?? '-'}</span> },
        { content: <span>{p.serv ?? '-'}</span> },
        { content: <span>{p.dept ?? '-'}</span> },
        { content: <span>{p.sDept ?? '-'}</span> },
        { content: <span>{p.parent?.name ?? '-'}</span> },
        {
          content: (
            <div className={cn('flex gap-2 justify-end')}>
              <MainButton
                size='sm'
                color='white'
                disabled={!canEdit}
                onClick={() => {
                  setEditing(p)
                  setForm({
                    code: p.code ?? '',
                    description: p.description ?? '',
                    div: p.div ?? null,
                    serv: p.serv ?? null,
                    dept: p.dept ?? null,
                    sDept: p.sDept ?? null,
                    parentId: p.parentId ?? null,
                  })
                }}
              >
                Modifier
              </MainButton>
              <MainButton
                size='sm'
                color='white'
                disabled={!canEdit}
                onClick={() => {
                  setDeleteTarget(p)
                  setDeleteOpen(true)
                }}
              >
                Supprimer
              </MainButton>
            </div>
          ),
        },
      ],
    }))
  }, [items, canEdit])

  return (
    <div className={cn('p-8 h-full', 'bg-grey-scale-50')}>
      <DeletePosteModal
        isOpen={deleteOpen}
        setIsOpen={setDeleteOpen}
        poste={deleteTarget ? { id: deleteTarget.id, code: deleteTarget.code, description: deleteTarget.description } : null}
        postes={(items ?? []).map((p) => ({ id: p.id, code: p.code, description: p.description }))}
        canEdit={canEdit}
        onDeleted={() => {
          setDeleteOpen(false)
          setDeleteTarget(null)
          loadPostes()
        }}
      />
      <div className='bg-white py-10 px-8 rounded-[16px]'>
        <TitleWithLinks
          containerClassName={cn('mb-10')}
          links={[
            { href: '#', label: 'FlashWork' },
            { href: '#', label: 'Postes' },
          ]}
          title='Postes'
        />

        {!canEdit && (
          <div className='mb-6 p-4 rounded-[12px] bg-grey-scale-50 text-grey-scale-700'>
            AccÃ¨s en lecture seule. (Super-Admin requis pour modifier.)
          </div>
        )}

        <div className='flex items-end gap-3 flex-wrap mb-8'>
          <div className='min-w-[280px]'>
            <SimpleInput
              label='Recherche'
              placeholder='Code ou description...'
              value={search}
              onChange={(e: any) => setSearch(e.target.value)}
            />
          </div>
          <MainButton onClick={() => loadPostes()} disabled={loading}>
            Rechercher
          </MainButton>
        </div>

        <div className='grid grid-cols-1 lg:grid-cols-3 gap-6'>
          <div className='lg:col-span-2'>
            <MainTable
              has_checkbox={false}
              heading={{
                cells: [
                  { name: 'Code', tdWidth: '10%' },
                  { name: 'Description', tdWidth: '25%' },
                  { name: 'Div', tdWidth: '6%' },
                  { name: 'Serv', tdWidth: '6%' },
                  { name: 'Dept', tdWidth: '6%' },
                  { name: 'S-dÃ©pt', tdWidth: '7%' },
                  { name: 'Parent', tdWidth: '18%' },
                  { name: '', tdWidth: '22%' },
                ],
              }}
              body={{ data: rows }}
            />
          </div>

          <div className='border border-grey-scale-100 rounded-[16px] p-5'>
            <div className='flex items-center justify-between mb-3'>
              <h3 className='H4 font-bold'>{editing ? 'Modifier un poste' : 'Ajouter un poste'}</h3>
              {editing && (
                <button
                  className='text-grey-scale-500 underline'
                  onClick={() => {
                    setEditing(null)
                    setForm({
                      code: '',
                      description: '',
                      div: 99,
                      serv: 1,
                      dept: 1,
                      sDept: 999,
                      parentId: null,
                    })
                  }}
                >
                  Annuler
                </button>
              )}
            </div>

            <SimpleInput
              label='Code'
              placeholder='SERVEUR'
              value={form.code}
              onChange={(e: any) => setForm((s) => ({ ...s, code: e.target.value }))}
            />
            <div className='mt-3'>
              <SimpleInput
                label='Description'
                placeholder='SERVEUR(SE)'
                value={form.description}
                onChange={(e: any) => setForm((s) => ({ ...s, description: e.target.value }))}
              />
            </div>

            <div className='grid grid-cols-2 gap-3 mt-3'>
              <SimpleInput
                label='Div.'
                type='number'
                value={form.div ?? ''}
                onChange={(e: any) =>
                  setForm((s) => ({ ...s, div: e.target.value === '' ? null : Number(e.target.value) }))
                }
              />
              <SimpleInput
                label='Serv.'
                type='number'
                value={form.serv ?? ''}
                onChange={(e: any) =>
                  setForm((s) => ({ ...s, serv: e.target.value === '' ? null : Number(e.target.value) }))
                }
              />
              <SimpleInput
                label='Dept.'
                type='number'
                value={form.dept ?? ''}
                onChange={(e: any) =>
                  setForm((s) => ({ ...s, dept: e.target.value === '' ? null : Number(e.target.value) }))
                }
              />
              <SimpleInput
                label='S-dÃ©pt'
                type='number'
                value={form.sDept ?? ''}
                onChange={(e: any) =>
                  setForm((s) => ({ ...s, sDept: e.target.value === '' ? null : Number(e.target.value) }))
                }
              />
            </div>

            <div className='mt-4'>
              <label className='B-S font-semibold text-grey-scale-700'>Poste Parent (Snapshot)</label>
              <select
                className='mt-2 w-full border border-grey-scale-200 rounded-[10px] px-3 py-3'
                value={form.parentId ?? ''}
                onChange={(e) => setForm((s) => ({ ...s, parentId: e.target.value || null }))}
                disabled={!canEdit}
              >
                <option value=''>â Aucun â</option>
                {parents.map((pp) => (
                  <option key={pp.id} value={pp.id}>
                    {pp.name}
                  </option>
                ))}
              </select>
            </div>

            <MainButton
              className='mt-5 w-full justify-center'
              disabled={!canEdit || saving || !form.code.trim() || !form.description.trim()}
              onClick={() => savePoste()}
            >
              {editing ? 'Enregistrer' : 'Ajouter'}
            </MainButton>

            <p className='text-grey-scale-500 text-xs mt-3'>
              Suppression: le serveur bloque la suppression si des utilisateurs sont encore assignÃ©s. TransfÃ©rez dâabord.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
