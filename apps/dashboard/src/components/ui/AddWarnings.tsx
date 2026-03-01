"use client";
import { axiosCreateWrittenWarning } from "@repo/api";
import { TCreateWrittenWarningInput } from "@repo/db";
import { useMutation } from "@tanstack/react-query";
import { useParams } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "react-hot-toast";
import Logo from "../../assets/icons/Logo";
import SimpleBtn from "./buttons/SimpleBtn";

interface AddWarningModalProps {
    isOpen: boolean;
    setIsOpen: (value: boolean) => void;
}

type FormValues = {
    name: string;
    description: string;
    file: FileList;
};

const AddWarningModal = ({ isOpen, setIsOpen }: AddWarningModalProps) => {
    const closeModal = useCallback(() => {
        setIsOpen(false);
        setLoading(false);
        reset();
    }, [setIsOpen]);

    const [loading, setLoading] = useState(false);
    const fileInputRef = useRef<HTMLInputElement>(null);
    const params = useParams();
    const accountId = params?.id as string;

    const { register, handleSubmit, watch, reset } = useForm<FormValues>();

    const file = watch("file")?.[0];
    const { ref: fileRef, ...fileRest } = register("file");

    const { mutate, isPending } = useMutation({
        mutationKey: ["uploadWrittenWarning"],
        mutationFn: (data: TCreateWrittenWarningInput) => axiosCreateWrittenWarning(data),
        onSuccess: () => {
            toast.success("Avertissement ajouté !");
            reset();
            setIsOpen(false);
        },
        onError: () => toast.error("Échec de l'ajout de l'avertissement"),
    });

    const onSubmit = (data: FormValues) => {
        mutate({
            description: data.description,
            account: { connect: { id: accountId } },
            title: data.name,
        });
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

                                    <div className="w-full flex flex-col items-center justify-center gap-4">
                                        <input
                                            {...register("name", { required: true })}
                                            className="w-full border border-gray-300 rounded px-3 py-2"
                                            placeholder="Nom de l'avertissement"
                                        />
                                        <textarea
                                            {...register("description", { required: true })}
                                            className="w-full border border-gray-300 rounded px-3 py-2"
                                            placeholder="Description"
                                        />

                                        {/* <div className="flex flex-col items-center gap-1 w-full">
                                            <SimpleBtn
                                                style="black"
                                                title="Choisir un fichier"
                                                onClick={(e) => {
                                                    e.preventDefault();
                                                    fileInputRef.current?.click();
                                                }}
                                            />
                                            <input
                                                type="file"
                                                accept=".pdf,.doc,.docx"
                                                className="hidden"
                                                ref={(e) => {
                                                    fileRef(e);
                                                    fileInputRef.current = e;
                                                }}
                                                {...fileRest}
                                            />
                                            <p className="text-sm text-gray-600 text-center">
                                                {file ? file.name : "Aucun fichier sélectionné"}
                                            </p>
                                        </div> */}
                                    </div>

                                    <div className="flex flex-col lg:flex-row items-center justify-center gap-4">
                                        <SimpleBtn
                                            onClick={closeModal}
                                            title="Annuler"
                                            style="grey"
                                        />
                                        <SimpleBtn
                                            style="black"
                                            title={isPending ? "Ajout..." : "Ajouter"}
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

export default AddWarningModal;
