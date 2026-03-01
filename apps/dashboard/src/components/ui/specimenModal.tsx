"use client";
import { useCallback, useEffect, useState } from "react";
import Logo from "../../assets/icons/Logo";
import SimpleBtn from "./buttons/SimpleBtn";

type SpecimenAlertModalProps = {
    isOpen: boolean;
    setIsOpen: (value: boolean) => void;
    onGoToSettings?: () => void; // Optional redirect function
};

const SpecimenAlertModal = ({ isOpen, setIsOpen, onGoToSettings }: SpecimenAlertModalProps) => {
    const [loading, setLoading] = useState(false);

    const closeModal = useCallback(() => {
        setIsOpen(false);
        setLoading(false);
    }, [setIsOpen]);

    const handleConfirm = () => {
        setLoading(true);
        setTimeout(() => {
            setLoading(false);
            setIsOpen(false);
            if (onGoToSettings) onGoToSettings();
        }, 500);
    };

    useEffect(() => {
        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === "Escape") closeModal();
        };

        if (isOpen) {
            document.addEventListener("keydown", handleKeyDown);
        }

        return () => {
            document.removeEventListener("keydown", handleKeyDown);
        };
    }, [isOpen, closeModal]);

    return (
        <div className="z-50">
            {isOpen && (
                <>
                    <div className="fixed z-[99999] inset-0 bg-[#27A376] bg-opacity-40 blur-2xl" />
                    <div
                        id="specimen-modal"
                        aria-hidden="true"
                        className="fixed top-0 right-0 left-0 z-[9999999] flex justify-center items-center w-full h-[calc(100%-1rem)] max-h-full overflow-y-auto overflow-x-hidden"
                    >
                        <div className="relative p-4 w-full max-w-2xl max-h-full">
                            <div className="relative bg-white flex flex-col items-center gap-6 rounded-[24px] px-7 py-6 shadow">
                                <div className="flex items-center justify-center">
                                    <Logo />
                                </div>

                                <div className="w-full flex flex-col items-center justify-center gap-2">
                                    <h4 className="text-base font-bold font-Nunito text-red-600">
                                        Action requise!
                                    </h4>
                                    <p className="text-sm font-medium font-Nunito text-center text-grey-scale-500">
                                        Vous devez importer votre spécimen de chèque afin de
                                        correctement utiliser la plateforme.
                                        <br />
                                        Pour configurer votre spécimen de chèque, rendez-vous dans
                                        les paramètres de votre compte et importez votre fichier.
                                    </p>
                                </div>

                                <div className="flex flex-col lg:flex-row items-center justify-center gap-4">
                                    <SimpleBtn
                                        onClick={closeModal}
                                        title="Plus tard"
                                        style="grey"
                                    />
                                    <button
                                        onClick={handleConfirm}
                                        className={`capitalize mouse-over font-bold text-sm cursor-pointer bg-primary-500 rounded-[10px] py-3 w-[200px] text-white transition hover:bg-opacity-90 ${
                                            loading
                                                ? "pointer-events-none animate-pulse flex items-center gap-2 justify-center"
                                                : ""
                                        }`}
                                    >
                                        {loading ? (
                                            <>
                                                <span>Redirection</span>
                                                <span className="loading loading-dots loading-xs"></span>
                                            </>
                                        ) : (
                                            "Aller aux paramètres"
                                        )}
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </>
            )}
        </div>
    );
};

export default SpecimenAlertModal;
