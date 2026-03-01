'use client'

import { PaginationMain } from '@/components/ui/components/pagination/main'
import { TitleWithLinks } from '@/components/ui/components/titles/withLinks'
import FilterBar from '@/components/ui/filters/FilterBar'
import { useAuthStore } from '@/zustand/auth'
import { AxiosgetEmployeesByResponsableId } from '@repo/api'
import { TAccount } from '@repo/db'
import { useMutation } from '@tanstack/react-query'
import cn from 'classnames'
import { useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'
import toast from 'react-hot-toast'
import Download from '../../assets/icons/Download'
import Plus from '../../assets/icons/Plus'
import TableComponent from '../../components/employe/table/tabel'

export default function Index() {
  const [page, setPage] = useState(1)
  const [perPage, setPerPage] = useState(5)
  const [selectedRows, setSelectedRows] = useState<Record<string, boolean>>({})
  const [accounts, setAccounts] = useState<TAccount[]>([])
  const [search, setSearch] = useState('')
  const [enterpriseId, setEnterpriseId] = useState<string | null>(null)
  const [status, setStatus] = useState<string | null>(null)
  const [reupload, setreupload] = useState<boolean>(false)

  const { session } = useAuthStore()
  const route = useRouter()

  const { mutate: getAccounts } = useMutation({
    mutationKey: ['getAccounts'],
    mutationFn: AxiosgetEmployeesByResponsableId,
    onSettled: (data, error) => {
      if (error) {
        toast.error(error.message)
      } else if (data?.data.result) {
        setAccounts(data.data.result)
      }
    },
  })

  useEffect(() => {
    getAccounts()
  }, [])
  useEffect(() => {
    getAccounts()
  }, [reupload])

  const filteredAccounts = accounts.filter((acc) => {
    const name = acc.name?.toLowerCase() || ''
    const email = acc.email?.toLowerCase() || ''
    const matchesSearch =
      name.includes(search.toLowerCase()) ||
      email.includes(search.toLowerCase())
    const matchesEnterprise = !enterpriseId || acc.enterpriseId === enterpriseId
    const matchesStatus = !status || acc.status === status
    const isNotBlocked = acc.status !== 'BLOCKED'

    return matchesSearch && matchesEnterprise && matchesStatus && isNotBlocked
  })

  return (
    <div className={cn('p-8 h-full', 'bg-grey-scale-50')}>
      <div className="bg-white py-10 px-8 rounded-[16px]">
        <TitleWithLinks
          containerClassName={cn('mb-10')}
          links={[
            { href: '#', label: 'Flashwork' },
            { href: '#', label: 'Employés' },
          ]}
          title="Employés"
          btn_1="Télécharger"
          btn_1_icon={<Download />}
          btn_2={
            session?.role === 'SUPER_ADMIN' || session?.role === 'RESPONSABLE'
              ? 'Ajouter'
              : undefined
          }
          btn_2_icon={
            session?.role === 'SUPER_ADMIN' ||
            session?.role === 'RESPONSABLE' ? (
              <Plus />
            ) : undefined
          }
          btn_2_fn={
            session?.role === 'SUPER_ADMIN' || session?.role === 'RESPONSABLE'
              ? () => route.push('/employe/add_employe')
              : undefined
          }
          selectedValues={selectedRows}
        />

        <FilterBar
          placeholder="Rechercher un employé"
          onSearchChange={(value) => setSearch(value)}
          onEnterpriseChange={(val) => setEnterpriseId(val)}
          onStatusChange={(val) => setStatus(val)}
        />

        <TableComponent
          data={filteredAccounts.slice((page - 1) * perPage, page * perPage)}
          onChange={(value) => setSelectedRows(value)}
          setreupload={setreupload}
          reupload={reupload}
        />

        <PaginationMain
          paginationSection={{
            displayedButtons: 6,
            page,
            pages: Math.ceil(filteredAccounts.length / perPage),
            setPage,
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
