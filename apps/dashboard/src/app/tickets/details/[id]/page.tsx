'use client'

import SimpleBtn from '@/components/ui/buttons/SimpleBtn'
import { TitleWithLinks } from '@/components/ui/components/titles/withLinks'
import DraftEditor from '@/components/ui/rich text editor/RTEComponent'
import { axiosGetTicketById, axiosReplayTicket } from '@repo/api'
import { TTicketWithAccount } from '@repo/db'
import { useMutation } from '@tanstack/react-query'
import classNames from 'classnames'
import { useParams } from 'next/navigation'
import { useEffect, useState } from 'react'
import toast from 'react-hot-toast'

const ViewTicketPage = () => {
  const params = useParams()
  const ticketId = params?.id as string

  const [ticket, setTicket] = useState<TTicketWithAccount | null>(null)
  const [replyContent, setReplyContent] = useState('')

  const { mutate: getTicket } = useMutation({
    mutationKey: ['getTicket', ticketId],
    mutationFn: () => axiosGetTicketById(ticketId),
    onSuccess: (data) => {
      setTicket(data.data.result)
    },
    onError: (err: any) => toast.error(err.message),
  })

  const { mutate: sendReply, isPending } = useMutation({
    mutationKey: ['replyTicket'],
    mutationFn: () => axiosReplayTicket(ticketId, { content: replyContent }),
    onSuccess: () => {
      toast.success('Réponse envoyée par email avec succès')
      setReplyContent('')
    },
    onError: (err: any) => toast.error(err.message),
  })

  useEffect(() => {
    if (ticketId) getTicket()
  }, [ticketId])

  return (
    <div className={classNames('p-8 h-full', 'bg-grey-scale-50')}>
      <div className="bg-white py-10 px-8 rounded-[16px]">
        <TitleWithLinks
          containerClassName="mb-10"
          links={[
            { href: '/', label: 'Flashwork' },
            { href: '/tickets', label: 'Tickets' },
          ]}
          title="Détail du ticket"
        />

        {ticket ? (
          <div className="space-y-6">
            <div>
              <h3 className="font-semibold text-lg">{ticket.title}</h3>
              <h3 className="font-semibold text-lg">{ticket?.Account?.name}</h3>
              <h3 className="font-semibold text-lg">
                {ticket?.Account?.email}
              </h3>
              <p className="text-sm text-gray-600">Type: {ticket.type}</p>
              {ticket.category ? (
                <p className="text-sm text-gray-600">
                  Catégorie: {ticket.category}
                </p>
              ) : (
                ''
              )}
              <p className="text-sm text-gray-400">
                Créé le: {new Date(ticket.createdAt).toLocaleString('fr-CA')}
              </p>
            </div>

            <div
              className="prose max-w-full border-t pt-6"
              //@ts-ignore
              dangerouslySetInnerHTML={{ __html: ticket.content }}
            />

            {ticket.ticketUrl && (
              <div className="mt-6">
                <h4 className="font-semibold text-sm mb-2">Pièce jointe</h4>
                <a
                  href={ticket.ticketUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary-500 underline text-sm"
                >
                  Voir le fichier joint
                </a>
              </div>
            )}

            <div className="pt-8 border-t">
              <h4 className="text-base font-medium mb-3">Répondre par email</h4>

              <DraftEditor
                onChangeContent={setReplyContent}
                //@ts-ignore
                content={replyContent}
              />
              <div className="mt-4">
                <SimpleBtn
                  style="black"
                  title={isPending ? 'Envoi...' : 'Envoyer la réponse'}
                  onClick={() => sendReply()}
                  disabled={isPending || !replyContent.trim()}
                />
              </div>
            </div>
          </div>
        ) : (
          <p className="text-center">Chargement du ticket...</p>
        )}
      </div>
    </div>
  )
}

export default ViewTicketPage
