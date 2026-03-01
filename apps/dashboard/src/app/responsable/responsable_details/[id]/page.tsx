'use client'

import { useMutation } from '@tanstack/react-query'
import cn from 'classnames'
import { useParams, useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'
import toast from 'react-hot-toast'

import Delete from '@/assets/icons/Delete'
import View from '@/assets/icons/View'
import image from '../../../../assets/images/profile_picture.jpg'

import UploadForm from '@/components/employe/add/addDocument'
import { SideBar } from '@/components/employe/details/SideBar'
import ResonsableDetails from '@/components/Responsables/details/DetailsSidebar'
import AddDocumentModal from '@/components/ui/AddDocumentModel'
import { TitleWithLinks } from '@/components/ui/components/titles/withLinks'
import DeleteWarningModal from '@/components/ui/DeleteWarningModal'

import { useAuthStore } from '@/zustand/auth'

import {
  axiosDeleteDocument,
  axiosDeleteResponsable,
  axiosGetAllDocuments,
  axiosGetEnterpriseById,
  axiosGetResponsableByAccountId,
} from '@repo/api'
import { TDocument } from '@repo/db'

export default function Index() {
  const params = useParams()
  const id = params?.id as string
  const router = useRouter()
  const { session } = useAuthStore()
  const [enterprise, setEnterprise] = useState<any>()
  const [allResponsables, setAllResponsables] = useState<any>()
  const [AllDocs, setAllDocs] = useState<TDocument[]>([])
  const [addDocument, setAddDocument] = useState(false)
  const [deleteModal, setDeleteModal] = useState(false)
  const [selectedDelete, setSelectedDelete] = useState('')
  const [isSelected, setIsSelected] = useState<'general' | 'document'>(
    'general'
  )

  const { mutate: fetchResponsables, isPending } = useMutation({
    mutationFn: axiosGetResponsableByAccountId,
    onSuccess: (data: any) => {
      setAllResponsables(data.data.result || [])
    },
    onError: (error: any) => {
      toast.error(
        error?.message || 'Erreur lors du chargement des responsables'
      )
    },
  })

  const { mutate: fetchDoc } = useMutation({
    mutationFn: axiosGetAllDocuments,
    onSuccess: (data: any) => {
      setAllDocs(data.data.result || [])
    },
    onError: (error: any) => {
      toast.error(error?.message || 'Erreur lors du chargement des documents')
    },
  })
  const { mutate: fetchenterprise } = useMutation({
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
  const { mutate: deleteDoc } = useMutation({
    mutationFn: axiosDeleteDocument,
    onSuccess: (data: any) => {
      toast.success(data.data.msg)
    },
    onError: (error: any) => {
      toast.error(error?.message)
    },
  })

  const { mutate: deleteemp } = useMutation({
    mutationFn: axiosDeleteResponsable,
    onSuccess: (data: any) => {
      toast.success(data.data.msg)
      router.back()
    },
    onError: (error: any) => {
      toast.error(error?.message)
    },
  })
  useEffect(() => {
    if (allResponsables) fetchenterprise(allResponsables?.enterpriseId)
  }, [allResponsables])
  useEffect(() => {
    fetchResponsables(id)
  }, [id])

  useEffect(() => {
    fetchDoc(id)
  }, [deleteModal, addDocument, id])

  const handleDelete = () => {
    deleteDoc(selectedDelete)
  }

  if (isPending) {
    return (
      <div className="w-full h-full flex items-center justify-center">
        <p>Chargement...</p>
      </div>
    )
  }

  return (
    <div className={cn('p-8 h-full', 'bg-grey-scale-50')}>
      <DeleteWarningModal
        name={`ce document`}
        handelDelete={handleDelete}
        isOpen={deleteModal}
        setIsOpen={setDeleteModal}
      />

      <AddDocumentModal
        handelDelete={() => {}}
        allResponsables={allResponsables}
        isOpen={addDocument}
        setIsOpen={setAddDocument}
      />

      <div className="bg-white py-10 px-8 rounded-[16px]">
        <TitleWithLinks
          containerClassName="mb-10"
          links={[
            { href: '#', label: 'Flashwork' },
            { href: '/responsable/', label: 'Responsable' },
            { href: '#', label: 'Détails' },
          ]}
          title="Responsable"
        />

        <div className="w-full flex flex-col lg:flex-row items-start gap-8">
          <SideBar
            id={id}
            state="details"
            name={allResponsables?.name || ''}
            job_name={allResponsables?.job || ''}
            email={allResponsables?.email || ''}
            phone={allResponsables?.phone || ''}
            responsable={enterprise?.responsables}
            image={allResponsables?.picture || image}
            onSubmit={undefined}
            deleteemp={deleteemp}
            buisness_name={enterprise?.name || ''}
            buisness_id={enterprise?.id || ''}
            hireDate={allResponsables?.hireDate || ''}
          />

          <div className="w-full flex flex-col rounded-2xl bg-white lg:py-8 lg:px-6 gap-8">
            <div className="flex items-center gap-4">
              {['general', 'document'].map((tab) => (
                <span
                  key={tab}
                  className={`cursor-pointer py-3 transition-all duration-300 ease-in-out ${
                    isSelected === tab
                      ? 'font-bold text-sm font-Nunito border-b-2 border-primary-500 text-primary-500'
                      : 'font-semibold text-sm font-Nunito text-grey-scale-600'
                  }`}
                  onClick={() => setIsSelected(tab as typeof isSelected)}
                >
                  {tab === 'general' ? 'Général' : 'Documents'}
                </span>
              ))}
            </div>

            {isSelected === 'general' ? (
              <div className="w-full flex items-start justify-start">
                <ResonsableDetails id={id} />
              </div>
            ) : (
              <div className="w-full flex flex-col items-start justify-start">
                <div className="w-full flex flex-col items-start justify-start gap-6">
                  <UploadForm
                    allResponsables={allResponsables}
                    setAddDocument={setAddDocument}
                  />

                  <div className="w-full overflow-auto rounded-xl border border-grey-scale-200 shadow-sm">
                    <table className="min-w-full divide-y divide-grey-scale-200">
                      <thead className="bg-grey-scale-100 text-left text-sm font-bold text-grey-scale-800">
                        <tr>
                          <th className="px-6 py-4">Nom du document</th>
                          <th className="px-6 py-4">Type</th>
                          <th className="px-6 py-4">Date</th>
                          <th className="px-6 py-4">Signature requise</th>
                          <th className="px-6 py-4">Action</th>
                        </tr>
                      </thead>
                      <tbody className="bg-white divide-y divide-grey-scale-100">
                        {AllDocs.map((doc: TDocument) => (
                          <tr
                            key={doc.id}
                            className="text-sm text-grey-scale-700"
                          >
                            <td className="px-6 py-4 font-semibold">
                              {doc.name}
                            </td>
                            <td className="px-6 py-4">{doc.type}</td>
                            <td className="px-6 py-4">
                              {new Date(doc.createdAt).toLocaleDateString(
                                'en-US'
                              )}
                            </td>
                            <td className="px-6 py-4">
                              {doc.signNeeded ? 'Oui' : 'Non'}
                            </td>
                            <td className="px-6 py-4 flex items-center">
                              {session?.role === 'SUPER_ADMIN' && (
                                <>
                                  <div className="p-2 rounded-xl mouse-over bg-green mr-2">
                                    <a
                                      href={doc.url}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                    >
                                      <View />
                                    </a>
                                  </div>
                                  <div
                                    onClick={(e) => {
                                      e.preventDefault()
                                      setSelectedDelete(doc.id)
                                      setDeleteModal(true)
                                    }}
                                    className="p-2 rounded-xl mouse-over bg-red"
                                  >
                                    <Delete />
                                  </div>
                                </>
                              )}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
