"use client";
import Logo from "@/assets/icons/Logo";
import { zodResolver } from "@hookform/resolvers/zod";
import { axiosUpdatePassword } from "@repo/api"; // you must implement this function
import { TUpdatePassword, ZUpdatePassword } from "@repo/types";
import { useMutation } from "@tanstack/react-query";
import { useCallback, useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "react-hot-toast";
import SimpleBtn from "./buttons/SimpleBtn";

type UpdatePasswordModalProps = {
    isOpen: boolean;
    setIsOpen: (value: boolean) => void;
};

const UpdatePasswordModal = ({ isOpen, setIsOpen }: UpdatePasswordModalProps) => {
    const closeModal = useCallback(() => {
        setIsOpen(false);
        setLoading(false);
        reset();
    }, [setIsOpen]);

    const [loading, setLoading] = useState(false);

    const {
        register,
        handleSubmit,
        formState: { errors },
        reset,
    } = useForm<TUpdatePassword>({
        resolver: zodResolver(ZUpdatePassword),
    });

    const { mutate, isPending } = useMutation({
        mutationKey: ["updatePassword"],
        mutationFn: axiosUpdatePassword,
        onSuccess: () => {
            toast.success("Mot de passe mis à jour !");
            closeModal();
        },
        onError: () => {
            toast.error("Erreur lors de la mise à jour");
        },
    });

    const onSubmit = (data: TUpdatePassword) => {
        mutate(data);
    };

    useEffect(() => {
        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === "Escape") {
                closeModal();
            }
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

                                    <div className="w-full flex flex-col gap-4">
                                        <div>
                                            <label className="font-semibold block mb-1">
                                                Ancien mot de passe
                                            </label>
                                            <input
                                                type="password"
                                                {...register("old_password")}
                                                className="w-full border border-gray-300 rounded p-2"
                                            />
                                            {errors.old_password && (
                                                <p className="text-sm text-red-500 mt-1">
                                                    {errors.old_password.message}
                                                </p>
                                            )}
                                        </div>

                                        <div>
                                            <label className="font-semibold block mb-1">
                                                Nouveau mot de passe
                                            </label>
                                            <input
                                                type="password"
                                                {...register("new_password")}
                                                className="w-full border border-gray-300 rounded p-2"
                                            />
                                            {errors.new_password && (
                                                <p className="text-sm text-red-500 mt-1">
                                                    {errors.new_password.message}
                                                </p>
                                            )}
                                        </div>

                                        <div>
                                            <label className="font-semibold block mb-1">
                                                Confirmer le mot de passe
                                            </label>
                                            <input
                                                type="password"
                                                {...register("confirm_password")}
                                                className="w-full border border-gray-300 rounded p-2"
                                            />
                                            {errors.confirm_password && (
                                                <p className="text-sm text-red-500 mt-1">
                                                    {errors.confirm_password.message}
                                                </p>
                                            )}
                                        </div>
                                    </div>

                                    <div className="flex flex-col lg:flex-row items-center justify-center gap-4">
                                        <SimpleBtn
                                            onClick={closeModal}
                                            title="Annuler"
                                            style="grey"
                                        />
                                        <SimpleBtn
                                            style="black"
                                            title={isPending ? "Mise à jour..." : "Mettre à jour"}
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

export default UpdatePasswordModal;
