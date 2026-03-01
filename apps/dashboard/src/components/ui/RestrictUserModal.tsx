"use client";
import { useCallback, useEffect, useState } from "react";
import Logo from "../../assets/icons/Logo";
import SimpleBtn from "./buttons/SimpleBtn";

type RestrictUserModalProps = {
    isOpen: boolean;
    setIsOpen: (value: boolean) => void;
    name: string;
    handleRestrict: (reason: string) => void;
};

const RestrictUserModal = ({ isOpen, setIsOpen, name, handleRestrict }: RestrictUserModalProps) => {
    const [loading, setLoading] = useState(false);
    const [reason, setReason] = useState("");

    const closeModal = useCallback(() => {
        setIsOpen(false);
        setLoading(false);
        setReason("");
    }, [setIsOpen]);

    const onSubmit = () => {
        if (!reason.trim()) return;
        setLoading(true);
        setTimeout(() => {
            handleRestrict(reason.trim());
            setLoading(false);
            closeModal();
        }, 500);
    };

    useEffect(() => {
        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === "Escape") closeModal();
        };

        if (isOpen) {
            document.addEventListener("keydown", handleKeyDown);
        }
        return () => document.removeEventListener("keydown", handleKeyDown);
    }, [isOpen, closeModal]);

    return (
        <div className="z-50">
            {isOpen && (
                <>
                    <div className="fixed z-[99999] inset-0 bg-[#27A376] bg-opacity-40 blur-2xl" />
                    <div className="fixed top-0 right-0 left-0 z-[9999999] flex justify-center items-center w-full h-[calc(100%-1rem)] max-h-full overflow-y-auto overflow-x-hidden">
                        <div className="relative p-4 w-full max-w-2xl max-h-full">
                            <div className="relative bg-white flex flex-col items-center gap-6 rounded-[24px] px-7 py-6 shadow">
                                <div className="flex items-center justify-center">
                                    <Logo />
                                </div>

                                <div className="w-full flex flex-col items-center gap-2">
                                    <h4 className="text-base font-bold font-Nunito text-red-600">
                                        Restreindre l'utilisateur
                                    </h4>
                                    <p className="text-sm text-center font-medium font-Nunito text-grey-scale-500">
                                        Vous êtes sur le point de restreindre{" "}
                                        <strong>{name}</strong>.<br />
                                        Veuillez spécifier la raison.
                                    </p>
                                </div>

                                <textarea
                                    rows={4}
                                    className="w-full border border-gray-300 rounded-md p-3 text-sm"
                                    placeholder="Raison de la restriction..."
                                    value={reason}
                                    onChange={(e) => setReason(e.target.value)}
                                />

                                <div className="flex flex-col lg:flex-row items-center justify-center gap-4 mt-2">
                                    <SimpleBtn onClick={closeModal} title="Annuler" style="grey" />
                                    <button
                                        onClick={onSubmit}
                                        disabled={!reason.trim() || loading}
                                        className={`capitalize font-bold text-sm cursor-pointer bg-error rounded-[10px] py-3 w-[200px] text-white transition hover:bg-opacity-90 ${
                                            loading
                                                ? "pointer-events-none animate-pulse flex items-center gap-2 justify-center"
                                                : ""
                                        }`}
                                    >
                                        {loading ? (
                                            <>
                                                <span>Restriction...</span>
                                                <span className="loading loading-dots loading-xs"></span>
                                            </>
                                        ) : (
                                            "Restreindre"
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

export default RestrictUserModal;
