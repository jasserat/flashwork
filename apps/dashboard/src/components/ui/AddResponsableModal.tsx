'use client';
import React, { useCallback, useEffect, useState } from 'react';
import Logo from '../../assets/icons/Logo';
import SimpleBtn from './buttons/SimpleBtn';

type DeleteModalProps = {
  handelDelete: () => void;
  setIsOpen: (value: boolean) => void;
  isOpen: boolean;
};

const AddResponsableModal = ({
  handelDelete,
  isOpen,
  setIsOpen,
}: DeleteModalProps) => {
  const closeModal = useCallback(() => {
    setIsOpen(false);
    setLoading(false);
  }, [setIsOpen]);

  const handeldeleteItem = () => {
    setLoading(true);
    setTimeout(() => {
      handelDelete();
      setLoading(false);
      setIsOpen(false);
    }, 1000);
  };

  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        closeModal();
      }
    };

    if (isOpen) {
      document.addEventListener('keydown', handleKeyDown);
    }

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, closeModal]);

  return (
    <div className="z-50">
      {isOpen && (
        <>
          <div className="fixed z-[99999] inset-0 bg-[#27A376]  bg-opacity-40 blur-2xl "></div>
          <div
            id="default-modal"
            aria-hidden="true"
            className="fixed top-0  right-0 left-0 z-[9999999] flex justify-center items-center w-full h-[calc(100%-1rem)] max-h-full overflow-y-auto overflow-x-hidden"
          >
            <div className="relative p-4 w-full max-w-2xl max-h-full">
              <div className="relative bg-white flex flex-col items-center gap-6 rounded-[24px] px-7 py-6 shadow 0">
                <div className="flex items-center justify-center">
                  <Logo />
                </div>

                <div className="w-full flex flex-col items-center justify-center gap-2 ">
                  <h4 className="text-base font-bold font-Nunito">
                    Supprimer l’employé
                  </h4>
                  <p className="text-xs font-medium font-Nunito text-grey-scale-500">
                    Désirez-vous supprimer l'employé définitivement?
                  </p>
                </div>

                <div className="flex flex-col lg:flex-row items-center justify-center gap-4"></div>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default AddResponsableModal;
