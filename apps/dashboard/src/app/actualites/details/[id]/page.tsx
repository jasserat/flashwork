'use client'
import { TitleWithLinks } from '@/components/ui/components/titles/withLinks'
import classNames from 'classnames'
import Image from 'next/image'
import { useParams, useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'

import { WorkIcon } from '@/assets/icons/components/work'
import Time from '@/assets/icons/Time'
import src from '@/assets/images/profile_picture.jpg'
import { axiosGetNewsById } from '@repo/api'
import { TNews } from '@repo/db'
import { useMutation } from '@tanstack/react-query'
import toast from 'react-hot-toast'

const page = () => {
  const route = useRouter()
  const params = useParams()
  const id = params?.id as string

  const [News, setNews] = useState<TNews>()
  const { mutate: getNews } = useMutation({
    mutationKey: ['getNewss'],
    mutationFn: axiosGetNewsById,
    onSettled: (data, error) => {
      if (error) {
        toast.error(error.message)
      } else if (data?.data.result) {
        setNews(data.data.result)
      }
    },
  })

  useEffect(() => {
    getNews(id)
  }, [])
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
              href: '/actualites/',
              label: 'Actualités',
            },
            {
              href: '#',
              label: 'Détails',
            },
          ]}
          title="Actualités"
        />
        <div className="w-full bg-white p-6 rounded-2xl flex flex-col items-start gap-6">
          <h3 className="font-bold text-lg lg:text-2xl">{News?.title}</h3>
          <div>
            <span className="px-3 py-1 text-primary-500 text-xs font-bold font-Nunito bg-primary-100 rounded-lg">
              {News?.type}
            </span>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <Image
                alt=""
                src={src}
                className="w-6 h-6 rounded-full object-cover"
              />
              <span className="font-Nunito font-normal text-sm text-grey-scale-900">
                {News?.Account?.name}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <Time className="w-[18px] h-[18px]" />
              <span className="text-sm font-[400] text-grey-scale-600">
                {News?.createdAt
                  ? new Date(News.createdAt).toLocaleDateString()
                  : 'N/A'}
              </span>
            </div>
            {News?.enterpriseNews?.enterprise?.name && (
              <div className="flex items-center gap-2">
                <WorkIcon className="w-[18px] h-[18px]" />
                <span className="text-sm font-[400] text-grey-scale-600">
                  {News?.enterpriseNews?.enterprise?.name}
                </span>
              </div>
            )}
          </div>

          <div
            className="p-6 flex flex-col items-start text-xs lg:text-sm font-medium"
            dangerouslySetInnerHTML={{ __html: News?.content ?? '' }}
          />
        </div>
      </div>
    </div>
  )
}

export default page
