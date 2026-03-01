"use client";
import { axiosupdateSevenShiftUserIDAdmin } from "@repo/api";
import { useMutation } from "@tanstack/react-query";
import { useParams } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "react-hot-toast";
import Logo from "../../assets/icons/Logo";
import SimpleBtn from "./buttons/SimpleBtn";

type AddDocInterface = {
    setIsOpen: (value: boolean) => void;
    isOpen: boolean;
    enterpriseId: string;
    sevenshiftUserIdUsed: string;
    userId: any;
};

type FormValues = {
    token: string;
};

const AddsevenshiftModalUserIdAdmin = ({
    isOpen,
    setIsOpen,
    enterpriseId,
    sevenshiftUserIdUsed,
    userId,
}: AddDocInterface) => {
    const closeModal = useCallback(() => {
        setIsOpen(false);
        reset();
    }, [setIsOpen]);

    const params = useParams();
    const accountId = params?.id as string;
    const [loading, setLoading] = useState(false);
    const [sevenshift, setSevenshift] = useState("");
    const [sevenshiftUserId, setSevenShiftUserID] = useState("");

    const { register, handleSubmit, reset } = useForm<FormValues>({
        defaultValues: {
            token: "",
        },
    });
    useEffect(() => {
        if (sevenshiftUserIdUsed) {
            setSevenShiftUserID(sevenshiftUserIdUsed);
        }
    }, [sevenshiftUserIdUsed]);

    const { mutate, isPending } = useMutation({
        mutationKey: ["submit7shiftsToken"],
        mutationFn: axiosupdateSevenShiftUserIDAdmin,
        onSuccess: (data) => {
            //@ts-ignore
            toast.success(data?.data?.msg || "Token enregistré avec succès !");
            reset();
            setIsOpen(false);
        },
        onError: () => toast.error("Échec de l’enregistrement du token"),
    });

    const onSubmit = () => {
        if (!sevenshiftUserId.trim()) {
            toast.error("Veuillez entrer un token.");
            return;
        }
        mutate({
            sevenshiftUserId: sevenshiftUserId,
            id: userId,
        });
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
                    <div className="fixed top-0 right-0 left-0 z-[9999999] flex justify-center items-center w-full h-[calc(100%-1rem)] max-h-full overflow-y-auto overflow-x-hidden">
                        <div className="relative p-4 w-full max-w-2xl max-h-full">
                            <form onSubmit={handleSubmit(onSubmit)}>
                                <div className="relative bg-white flex flex-col items-center gap-6 rounded-[24px] px-7 py-6 shadow">
                                    <div className="flex items-center justify-center">
                                        <Logo />
                                    </div>
                                    <div className="mb-4">
                                        <p className="font-semibold mb-1">
                                            👤 Comment un administrateur peut trouver l’User ID d’un
                                            employé :
                                        </p>
                                        <ul className="list-disc list-inside space-y-1">
                                            <li>
                                                Connectez-vous à votre compte administrateur
                                                sur&nbsp;
                                                <a
                                                    href="https://app.7shifts.com/"
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="text-blue-700 underline"
                                                >
                                                    7shifts
                                                </a>
                                                .
                                            </li>
                                            <li>
                                                Dans le menu principal, allez dans{" "}
                                                <strong>Team</strong> (ou <strong>Équipe</strong>).
                                            </li>
                                            <li>
                                                Cliquez sur le nom de l'utilisateur dont vous
                                                souhaitez obtenir l’ID.
                                            </li>
                                            <li>
                                                Une fois dans le profil de l’utilisateur, regardez
                                                l’URL dans la barre d’adresse :
                                                <br />
                                                <code className="bg-white px-2 py-0.5 rounded block mt-1 text-gray-800">
                                                    https://app.7shifts.com/user/
                                                    <strong>987654</strong>/edit
                                                </code>
                                            </li>
                                            <li>
                                                Le nombre visible dans l’URL est l’
                                                <strong>User ID</strong> de cet utilisateur.
                                            </li>
                                        </ul>
                                    </div>

                                    <div className="w-full flex flex-col items-center justify-center gap-4">
                                        <label className="w-full text-sm font-semibold">
                                            Identifiant utilisateur sur 7shifts
                                        </label>
                                        <input
                                            value={sevenshiftUserId}
                                            onChange={(e) => setSevenShiftUserID(e.target.value)}
                                            type="text"
                                            className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#27A376]"
                                            placeholder="Identifiant utilisateur sur 7shifts"
                                        />
                                    </div>

                                    <div className="flex flex-col lg:flex-row items-center justify-center gap-4">
                                        <SimpleBtn
                                            onClick={closeModal}
                                            title="Annuler"
                                            style="grey"
                                        />
                                        <SimpleBtn
                                            style="black"
                                            title={isPending ? "Enregistrement..." : "Enregistrer"}
                                            type="submit"
                                        />
                                    </div>
                                </div>
                            </form>
                        </div>
                    </div>
                </>
            )}
        </div>
    );
};

export default AddsevenshiftModalUserIdAdmin;
