'use client'
import Plus from '@/assets/icons/Plus'
import { PaginationMain } from '@/components/ui/components/pagination/main'
import { TitleWithLinks } from '@/components/ui/components/titles/withLinks'
import FilterBar from '@/components/ui/filters/FilterBar'
import { axiosGetAllEnterprises } from '@repo/api'
import { TEnterprise } from '@repo/db'
import { useMutation } from '@tanstack/react-query'
import cn from 'classnames'
import { useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'
import toast from 'react-hot-toast'
import TableComponent from '../../components/Entreprises/table/tabel'

const Page = () => {
  const [page, setPage] = useState(1)
  const [perPage, setPerPage] = useState(5)
  const [enterprise, setEnterprise] = useState<TEnterprise[]>([])
  const [search, setSearch] = useState('')

  const { mutate: getEnterprise } = useMutation({
    mutationKey: ['getEnterprises'],
    mutationFn: axiosGetAllEnterprises,
    onSettled: (data, error) => {
      if (error) {
        toast.error(error.message)
      } else if (data?.data.result) {
        setEnterprise(data.data.result)
      }
    },
  })

  const filtered = enterprise.filter((e) =>
    e.name.toLowerCase().includes(search.toLowerCase())
  )
  const route = useRouter()
  const paginated = filtered.slice((page - 1) * perPage, page * perPage)

  const [selectedRows, setSelectedRows] = useState<Record<string, boolean>>({})
  const [state, setstate] = useState(false)
  const ChangeState = () => {
    setstate(!state)
  }
  useEffect(() => {
    getEnterprise()
  }, [state, getEnterprise])
  return (
    <div className="p-8 h-full bg-grey-scale-50">
      <div className="bg-white py-10 px-8 rounded-[16px]">
        <TitleWithLinks
          containerClassName={cn('mb-10')}
          links={[
            {
              href: '#',
              label: 'Flashwork',
            },
            {
              href: '/entreprises/',
              label: 'Entreprises',
            },
          ]}
          title="Entreprises"
          btn_2="Ajouter"
          btn_2_icon={<Plus />}
          btn_2_fn={() => route.push('/entreprises/add_entreprises')}
          selectedValues={selectedRows}
        />

        <FilterBar
          filter={false}
          placeholder="Rechercher une entreprise"
          onSearchChange={setSearch}
        />

        <TableComponent data={paginated} ChangeState={ChangeState} />

        <PaginationMain
          paginationSection={{
            displayedButtons: 6,
            page,
            pages: Math.ceil(filtered.length / perPage),
            setPage,
          }}
          paginationDetails={{
            from: (page - 1) * perPage + 1,
            to: Math.min(page * perPage, filtered.length),
            itemsPerPageList: [5, 10, 15, 20],
            itemsPerPageSelected: perPage,
            totalItems: filtered.length,
            onChangeItemsPerPage: setPerPage,
          }}
        />
      </div>
    </div>
  )
}
export default Page
