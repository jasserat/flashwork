'use client';
import cn from 'classnames';
import { createContext, useContext, useState } from 'react';

export interface IModal {
  id: string;
  content: React.ReactNode;
  closeOnClickOutside?: boolean;
  bgClassNames?: string;
  containerClassNames?: string;
}

interface IModalProviderLayout {
  children: React.ReactNode;
}

const ModalContext = createContext<{
  createModal: (modal: IModal) => void;
  removeModal: (id: string) => void;
}>({
  createModal: () => null,
  removeModal: () => null,
});
export const ModalProviderLayout = ({ children }: IModalProviderLayout) => {
  const [modals, setModals] = useState<IModal[]>([]);

  const createModal = (modal: IModal) => {
    setModals([...modals, modal]);
  };

  const removeModal = (id: string) => {
    setModals(modals.filter((modal) => modal.id !== id));
  };

  return (
    <ModalContext.Provider value={{ createModal, removeModal }}>
      {children}
      {modals.map(
        (
          {
            content,
            closeOnClickOutside = false,
            id,
            bgClassNames,
            containerClassNames,
          },
          index
        ) => {
          return (
            <div
              onClick={() => {
                if (closeOnClickOutside) removeModal(id);
              }}
              key={`modal-${id}-${index}`}
              className={cn(
                'fixed top-0 left-0',
                'w-full h-full',
                'flex items-center justify-center',
                'bg-grey-scale-500/50',
                'transition-all duration-300',
                'z-50',
                bgClassNames
              )}
            >
              <div
                onClick={(e) => {
                  e.stopPropagation();
                  e.preventDefault();
                }}
                className={cn(
                  'bg-white',
                  'p-6 rounded-3xl',
                  'min-w-[460px]',
                  'transition-all duration-300',
                  containerClassNames
                )}
              >
                {content}
              </div>
            </div>
          );
        }
      )}
    </ModalContext.Provider>
  );
};

export const useModal = () => useContext(ModalContext);
