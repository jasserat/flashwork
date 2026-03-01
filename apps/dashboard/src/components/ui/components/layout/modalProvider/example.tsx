import LogoIcon from '@/assets/icons/components/logo'
import cn from 'classnames'
import { useModal } from '.'
import { MainButton } from '../../buttons/main'
export const ModalProviderExample = () => {
  const { createModal, removeModal } = useModal()
  return (
    <button
      className={cn('my-5 bg-primary-500 text-white', 'py-1 px-5 rounded-lg')}
      onClick={() => {
        createModal({
          closeOnClickOutside: true,
          content: (
            <div className={cn('flex flex-col items-center gap-6')}>
              <div className={cn('flex items-center gap-4')}>
                <LogoIcon className={cn('w-[61px] h-[69px]')} />
                <span className={cn('H3 text-grey-scale-900')}>Flashwork</span>
              </div>

              <div className={cn('flex flex-col gap-2')}>
                <h3 className={cn('B-L font-bold text-center')}>
                  Supprimer l’employé
                </h3>
                <p
                  className={cn(
                    'B-S font-medium text-center text-grey-scale-500'
                  )}
                >
                  Désirez-vous supprimer l&lsquo;employé définitivement?
                </p>
              </div>

              <div className={cn('flex items-center gap-4', 'w-full')}>
                <MainButton
                  onClick={() => removeModal('example-modal')}
                  size="md"
                  className={cn(
                    '!py-[14px]',
                    '!bg-grey-scale-200',
                    '!text-grey-scale-500',
                    '!B-M !font-bold !w-full justify-center'
                  )}
                >
                  Annuler
                </MainButton>
                <MainButton
                  size="md"
                  className={cn(
                    '!py-[14px]',
                    '!bg-error',
                    '!B-M !font-bold !w-full justify-center'
                  )}
                >
                  Supprimer
                </MainButton>
              </div>
            </div>
          ),
          id: 'example-modal',
        })
      }}
    >
      example modal
    </button>
  )
}
