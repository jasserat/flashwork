'use client'

import { useMutation } from '@tanstack/react-query'
import { useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'
import toast from 'react-hot-toast'

import { TitleWithLinks } from '@/components/ui/components/titles/withLinks'
import { useAuthStore } from '@/zustand/auth'
import {
  axiosGetNewsByEnterpriseId,
  axiosGetNewsBySuperAdmin,
  AxiosgetProfileInfo,
} from '@repo/api'
import { TAccount, TNews } from '@repo/db'
import Plus from '../../assets/icons/Plus'
import DocumentsItems from '../../components/actualites/DocumentsItems'

const Page = () => {
  const user = useAuthStore((state) => state.session)
  const router = useRouter()

  const [profile, setProfile] = useState<TAccount>()
  const [news, setNews] = useState<TNews[]>([])
  const [status, setStatus] = useState(false)

  const { mutate: fetchProfile } = useMutation({
    mutationKey: ['getProfile'],
    mutationFn: AxiosgetProfileInfo,
    onSuccess: (res) => {
      const result = res?.data?.result
      if (result) {
        setProfile(result)
      }
    },
    onError: (err: any) => toast.error(err.message),
  })

  const { mutate: fetchNewsByEnterprise } = useMutation({
    mutationKey: ['getNewsByEnterprise'],
    mutationFn: axiosGetNewsByEnterpriseId,
    onSuccess: (res) => {
      setNews(res?.data?.result || [])
    },
    onError: (err: any) => toast.error(err.message),
  })

  const { mutate: fetchNewsSuperAdmin } = useMutation({
    mutationKey: ['getNewsSuperAdmin'],
    mutationFn: axiosGetNewsBySuperAdmin,
    onSuccess: (res) => {
      setNews(res?.data?.result || [])
    },
    onError: (err: any) => toast.error(err.message),
  })

  useEffect(() => {
    fetchProfile()
  }, [])

  useEffect(() => {
    if (!profile) return

    if (profile.role === 'SUPER_ADMIN') {
      fetchNewsSuperAdmin()
    } else if (profile.enterpriseId) {
      console.log('Fetching news for enterprise:', profile.enterpriseId)
      fetchNewsByEnterprise(profile.enterpriseId)
    }
  }, [status, profile])

  return (
    <div className="p-8 h-full bg-grey-scale-50">
      <div className="bg-white py-10 px-8 rounded-[16px]">
        <TitleWithLinks
          containerClassName="mb-10"
          links={[
            { href: '/', label: 'FlashWork' },
            { href: '/actualites', label: 'Actualités' },
          ]}
          title="Actualités"
          btn_2={user?.role !== 'USER' ? 'Ajouter' : undefined}
          btn_2_icon={<Plus />}
          btn_2_fn={() => router.push('/actualites/add_actualites')}
        />
        <DocumentsItems newsList={news} status={status} setstatus={setStatus} />
      </div>
    </div>
  )
}

export default Page
