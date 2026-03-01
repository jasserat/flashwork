'use client'
import classNames from 'classnames'

import TicketTable from '@/components/tickets/table/tabel'
import { TitleWithLinks } from '@/components/ui/components/titles/withLinks'
import { useAuthStore } from '@/zustand/auth'
import {
  axiosGetAllTickets,
  AxiosgetProfileInfo,
  axiosGetTicketsByEnterpriseId,
} from '@repo/api'
import { useMutation } from '@tanstack/react-query'
import { useEffect, useState } from 'react'

const Page = () => {
  const [tickets, setTickets] = useState<any>([])
  const [profile, setprofile] = useState<any>()
  const [reload, setReload] = useState<any>(false)

  const { session } = useAuthStore()
  const { mutate: getprofile, isPending: loadingTwo } = useMutation({
    mutationKey: ['getprofiles'],
    mutationFn: AxiosgetProfileInfo,
    onSettled: (data, error) => {
      if (error) {
        console.error(error.message)
      } else if (data?.data.result) {
        setprofile(data.data.result)
      }
    },
  })
  const { mutate: getTickets, isPending: loading } = useMutation({
    mutationKey: ['getprofiles'],
    mutationFn: axiosGetAllTickets,
    onSettled: (data, error) => {
      if (error) {
        console.error(error.message)
      } else if (data?.data.result) {
        setTickets(data.data.result)
      }
    },
  })
  const { mutate: getTicketsEnt, isPending: loadingone } = useMutation({
    mutationKey: ['getprofiles'],
    mutationFn: axiosGetTicketsByEnterpriseId,
    onSettled: (data, error) => {
      if (error) {
        console.error(error.message)
      } else if (data?.data.result) {
        setTickets(data.data.result)
      }
    },
  })
  useEffect(() => {
    getprofile()
  }, [])
  useEffect(() => {
    if (session?.role === 'SUPER_ADMIN') {
      getTickets()
    } else if (session?.role === 'RESPONSABLE') {
      getTicketsEnt(profile?.enterpriseId)
    }
  }, [profile, reload])
  if (loadingTwo || loading || loadingone) {
    return (
      <div className="w-full h-full flex items-center justify-center">
        <p>Chargement...</p>
      </div>
    )
  }
  return (
    <div className={classNames('p-8 h-full', 'bg-grey-scale-50')}>
      <div className="bg-white py-10 px-8 rounded-[16px]">
        <TitleWithLinks
          containerClassName={classNames('mb-10')}
          links={[
            {
              href: '/',
              label: 'Flashwork',
            },
            {
              href: '#',
              label: 'Tickets',
            },
          ]}
          title="Tickets"
        />
        <TicketTable data={tickets} reload={reload} setReload={setReload} />
      </div>
    </div>
  )
}

export default Page
