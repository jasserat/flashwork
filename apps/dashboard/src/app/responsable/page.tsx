'use client'

import { PaginationMain } from '@/components/ui/components/pagination/main'
import { TitleWithLinks } from '@/components/ui/components/titles/withLinks'
import FilterBar from '@/components/ui/filters/FilterBar'
import { axiosGetAllResponsablesWithEnterprise } from '@repo/api'
import { TResponsableWithEnterprise } from '@repo/db'
import { useMutation } from '@tanstack/react-query'
import classNames from 'classnames'
import { useRouter } from 'next/navigation'
import { useEffect, useMemo, useState } from 'react'
import toast from 'react-hot-toast'
import Download from '../../assets/icons/Download'
import Plus from '../../assets/icons/Plus'
import TableComponent from '../../components/Responsables/table/tabel'

const Page = () => {
  const [search, setSearch] = useState('')
  const [page, setPage] = useState(1)
  const [perPage, setPerPage] = useState(10)
  const [allResponsables, setAllResponsables] = useState<
    TResponsableWithEnterprise[]
  >([])
  const [status, setStatus] = useState<string | null>(null)
  const [reupload, setreupload] = useState(false)

  const route = useRouter()

  const { mutate: fetchResponsables, isPending } = useMutation({
    mutationFn: axiosGetAllResponsablesWithEnterprise,
    onSuccess: (data: any) => {
      setAllResponsables(data.data.result || [])
    },
    onError: (error: any) => {
      toast.error(
        error?.message || 'Erreur lors du chargement des responsables'
      )
    },
  })
  useEffect(() => {
    fetchResponsables()
  }, [])
  useEffect(() => {
    fetchResponsables()
  }, [reupload])

  // 🔁 Flatten all Responsable.Account[] into one list
  const allAccounts = useMemo(() => {
    return allResponsables.map((account) => ({
      ...account,
      responsableId: account.id,
    }))
  }, [allResponsables])

  const [enterpriseId, setEnterpriseId] = useState<string | null>(null)

  const filteredAccounts = useMemo(() => {
    return allAccounts.filter((account :any) => {
      const nameMatch = account.name
        ?.toLowerCase()
        .includes(search.toLowerCase())
      const phoneMatch = account?.phone?.includes(search)
      const enterpriseMatch = account.enterprise?.name
        ?.toLowerCase()
        .includes(search.toLowerCase())
      const enterpriseFilterMatch =
        !enterpriseId || account.enterprise?.id === enterpriseId
      const matchesStatus = !status || account.status === status

      return (
        (nameMatch || phoneMatch || enterpriseMatch) &&
        enterpriseFilterMatch &&
        matchesStatus
      )
    })
  }, [allAccounts, search, enterpriseId, status])
  // 📄 Apply pagination
  const paginatedAccounts = useMemo(() => {
    const start = (page - 1) * perPage
    return filteredAccounts.slice(start, start + perPage)
  }, [filteredAccounts, page, perPage])

  return (
    <div className={classNames('p-8 h-full', 'bg-grey-scale-50')}>
      <div className="bg-white py-10 px-8 rounded-[16px]">
        <TitleWithLinks
          containerClassName="mb-10"
          links={[
            { href: '#', label: 'Flashwork' },
            { href: '#', label: 'Responsables' },
          ]}
          title="Responsables"
          btn_1="Télécharger"
          btn_1_icon={<Download />}
          btn_2="Ajouter"
          btn_2_icon={<Plus />}
          btn_2_fn={() => route.push('/responsable/add_responsable')}
        />

        <FilterBar
          job={false}
          filter={true}
          placeholder="Rechercher un responsable"
          onSearchChange={(val) => {
            setSearch(val)
            setPage(1)
          }}
          onEnterpriseChange={(val) => {
            setEnterpriseId(val)
            setPage(1)
          }}
          onStatusChange={(val) => setStatus(val)}
        />

        <TableComponent
          data={paginatedAccounts}
          isLoading={isPending}
          setreupload={setreupload}
          reupload={reupload}
        />

        <PaginationMain
          paginationSection={{
            displayedButtons: 6,
            page: page,
            pages: Math.ceil(filteredAccounts.length / perPage),
            setPage: setPage,
          }}
          paginationDetails={{
            from: (page - 1) * perPage + 1,
            to: Math.min(page * perPage, filteredAccounts.length),
            itemsPerPageList: [5, 10, 15, 20],
            itemsPerPageSelected: perPage,
            totalItems: filteredAccounts.length,
            onChangeItemsPerPage: (val) => {
              setPerPage(val)
              setPage(1)
            },
          }}
        />
      </div>
    </div>
  )
}

export default Page
