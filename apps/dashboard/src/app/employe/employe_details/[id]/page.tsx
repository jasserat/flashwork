'use client'
import cn from 'classnames'

import Delete from '@/assets/icons/Delete'
import View from '@/assets/icons/View'
import UploadForm from '@/components/employe/add/addDocument'
import Avertissement from '@/components/employe/details/Avertissement'
import { SideBar } from '@/components/employe/details/SideBar'
import ResonsableDetails from '@/components/Responsables/details/DetailsSidebar'
import AddDocumentModal from '@/components/ui/AddDocumentModel'
import { TitleWithLinks } from '@/components/ui/components/titles/withLinks'
import DeleteWarningModal from '@/components/ui/DeleteWarningModal'
import {
  axiosDeleteDocument,
  axiosDeleteUser,
  axiosGetAllDocuments,
  axiosGetEnterpriseById,
  axiosGetResponsableByAccountId,
} from '@repo/api'
import { TDocument } from '@repo/db'
import { useMutation } from '@tanstack/react-query'
import classNames from 'classnames'
import { useParams, useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'
import toast from 'react-hot-toast'
import image from '../../../../assets/images/profile_picture.jpg'

export default function Index() {
  const router = useRouter()

  const params = useParams()
  const id = params?.id as string
  const [allResponsables, setAllResponsables] = useState<any>()
  const [enterprise, setEnterprise] = useState<any>()
  const [AllDocs, setAllDocs] = useState<any>()
  const [isSelected, setIsSelected] = useState<
    'general' | 'document' | 'Avertissement'
  >('general')
  const [addDocument, setAddDocument] = useState(false)
  const [deleteModal, setDeleteModal] = useState(false)
  const [selectedDelete, setselectedDelete] = useState('')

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
    fetchResponsables(id)
  }, [])
  useEffect(() => {
    if (allResponsables) fetchenterprise(allResponsables?.enterpriseId)
  }, [allResponsables])

  const { mutate: fetchDoc, isPending: pendingFetchDoc } = useMutation({
    mutationFn: axiosGetAllDocuments,
    onSuccess: (data: any) => {
      setAllDocs(data.data.result || [])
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
    mutationFn: axiosDeleteUser,
    onSuccess: (data: any) => {
      toast.success(data.data.msg)
      router.back()
    },
    onError: (error: any) => {
      toast.error(error?.message)
    },
  })
  useEffect(() => {
    fetchDoc(id)
  }, [deleteModal, addDocument])
  if (isPending && pendingFetchDoc) {
    return (
      <div className="w-full h-full flex items-center justify-center">
        <p>Chargement...</p>
      </div>
    )
  }
  const handleDelete = () => {
    deleteDoc(selectedDelete)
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
        handelDelete={function (): void {
          throw new Error('Function not implemented.')
        }}
        allResponsables={allResponsables}
        setIsOpen={setAddDocument}
        isOpen={addDocument}
      />
      <div className="bg-white py-10 px-8 rounded-[16px]">
        <TitleWithLinks
          containerClassName={cn('mb-10')}
          links={[
            {
              href: '#',
              label: 'Flashwork',
            },
            {
              href: '/employe/',
              label: 'Employés',
            },
            {
              href: '#',
              label: `Détails du l'employé`,
            },
          ]}
          title="Employés"
        />
        <div className="w-full h-full flex flex-col lg:flex-row items-start gap-8 ">
          <SideBar
            buisness_name={enterprise?.name || ''}
            buisness_id={enterprise?.id || ''}
            email={allResponsables?.email || ''}
            image={allResponsables?.picture || image}
            job_name={allResponsables?.job || ''}
            hireDate={allResponsables?.hireDate || ''}
            name={allResponsables?.name || ''}
            phone={allResponsables?.phone || ''}
            responsable={enterprise?.responsables}
            id={id}
            state="details"
            onSubmit={undefined}
            deleteemp={() => deleteemp(id)}
          />
          <div className="w-full  flex flex-col rounded-2xl bg-white lg:py-8 lg:px-6 gap-8">
            <div className="flex items-center gap-4  ">
              <span
                className={`cursor-pointer py-3 transition-all duration-300 ease-in-out ${
                  isSelected === 'general'
                    ? 'font-bold text-sm font-Nunito border-b-2 border-primary-500 text-primary-500'
                    : 'font-semibold text-sm font-Nunito text-grey-scale-600'
                } `}
                onClick={() => setIsSelected('general')}
              >
                Général
              </span>
              <span
                className={`cursor-pointer py-3 transition-all duration-300 ease-in-out ${
                  isSelected === 'document'
                    ? 'font-bold text-sm font-Nunito border-b-2 border-primary-500 text-primary-500'
                    : 'font-semibold text-sm font-Nunito text-grey-scale-600'
                } `}
                onClick={() => setIsSelected('document')}
              >
                Documents
              </span>
              <span
                className={`cursor-pointer py-3 transition-all duration-300 ease-in-out ${
                  isSelected === 'Avertissement'
                    ? 'font-bold text-sm font-Nunito border-b-2 border-primary-500 text-primary-500'
                    : 'font-semibold text-sm font-Nunito text-grey-scale-600'
                } `}
                onClick={() => setIsSelected('Avertissement')}
              >
                Avertissements
              </span>
            </div>
            {isSelected === 'general' ? (
              <div className="w-full flex items-start justify-start">
                <ResonsableDetails id={id} />
              </div>
            ) : isSelected === 'document' ? (
              <div className="w-full flex flex-col items-start justify-start">
                <div className="w-full flex flex-col items-start justify-start gap-6">
                  {/* Always show the upload form full width */}
                  <UploadForm
                    allResponsables={allResponsables}
                    setAddDocument={setAddDocument}
                  />

                  {/* Document table like in the screenshot */}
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
                        {AllDocs?.map((doc: TDocument) => (
                          <tr
                            key={doc.id}
                            className="text-sm text-grey-scale-700"
                          >
                            <td className="px-6 py-4 font-semibold">
                              {doc.name}
                            </td>
                            <td className="px-6 py-4">{doc.type}</td>
                            <td className="px-6 py-4">
                              {new Date(doc?.createdAt).toLocaleDateString(
                                'en-US'
                              )}
                            </td>
                            <td className="px-6 py-4">
                              {doc.signNeeded ? 'Oui' : 'Non'}
                            </td>
                            <td className=" mt-2 flex flex-row justify-center items-center">
                              <div
                                className={classNames(
                                  'p-2 rounded-xl mouse-over bg-green mr-2'
                                )}
                              >
                                <a
                                  href={doc.url}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                >
                                  {' '}
                                  <View />
                                </a>
                              </div>

                              <div
                                onClick={(e) => {
                                  e.preventDefault()
                                  setselectedDelete(doc.id)
                                  setDeleteModal(true)
                                }}
                                className={classNames(
                                  'p-2 rounded-xl mouse-over bg-red'
                                )}
                              >
                                <Delete />
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
                {/* {AllDocs.map((doc: TDocument) => (
                                    <DocumentTableItem
                                        deleteFn={() => {}}
                                        detailFN={() => {}}
                                        time={doc?.createdAt || ""}
                                        title={""}
                                        name={doc?.name || ""}
                                        src={image}
                                        type={doc?.type || ""}
                                        published={false}
                                        id={doc.id}
                                    />
                                ))} */}
              </div>
            ) : (
              <>
                <Avertissement accountId={id} />
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
