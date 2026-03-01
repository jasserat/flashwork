"use client";
import { axiosCreateDocument } from "@repo/api";
import { useMutation } from "@tanstack/react-query";
import { useParams } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "react-hot-toast";
import Logo from "../../assets/icons/Logo";
import SimpleBtn from "./buttons/SimpleBtn";
import LabelDropDownNew from "./dropDown/LabelDropDownNew";

type AddDocInterface = {
    handelDelete: () => void;
    setIsOpen: (value: boolean) => void;
    isOpen: boolean;
    allResponsables: any;
};

type FormValues = {
    type: string;
    signNeeded: boolean;
    file: FileList;
};

const AddDocumentModal = ({
    handelDelete,
    isOpen,
    setIsOpen,
    allResponsables,
}: AddDocInterface) => {
    const closeModal = useCallback(() => {
        setIsOpen(false);
        setLoading(false);
        reset();
    }, [setIsOpen]);

    const [loading, setLoading] = useState(false);
    const fileInputRef = useRef<HTMLInputElement>(null);
    const params = useParams();
    const accountId = params?.id as string;

    const { register, handleSubmit, watch, setValue, reset } = useForm<FormValues>({
        defaultValues: {
            signNeeded: false,
            type: "CONTRAT_DE_TRAVAIL",
        },
    });

    const file = watch("file")?.[0];
    const typeValue = watch("type");
    const signNeededValue = watch("signNeeded");
    const { ref: fileRef, ...fileRest } = register("file");

    const { mutate, isPending } = useMutation({
        mutationKey: ["uploadDocument"],
        mutationFn: axiosCreateDocument,
        onSuccess: () => {
            toast.success("Fichier téléversé !");
            reset();
            setIsOpen(false);
        },
        onError: () => toast.error("Échec du téléversement"),
    });

    const onSubmit = (data: FormValues) => {
        if (!data.file?.[0]) {
            toast.error("Veuillez sélectionner un fichier.");
            return;
        }

        const formData = new FormData();
        formData.append("file", data.file[0]);

        const payload = {
            name: data.file[0].name,
            type: data.type,
            signNeeded: data.signNeeded,
            status: "PENDING",
            Account: { connect: { id: accountId } },
            enterprise: {
                connect: { id: allResponsables?.enterpriseId ?? "" },
            },
        };

        formData.append("data", JSON.stringify(payload));
        mutate(formData);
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
                                        <LabelDropDownNew
                                            buttonLabel="Contrat de travail"
                                            name="type"
                                            value={typeValue}
                                            options={[
                                                {
                                                    label: "Contrat de travail",
                                                    value: "CONTRAT_DE_TRAVAIL",
                                                },
                                                {
                                                    label: "T4 / Relevé 1",
                                                    value: "T4_RELEVE1",
                                                },
                                            ]}
                                            setValue={(val) => setValue("type", val)}
                                            label="Type de document"
                                        />

                                        <LabelDropDownNew
                                            buttonLabel="Non"
                                            name="signNeeded"
                                            value={signNeededValue?.toString()}
                                            options={[
                                                { label: "Oui", value: "true" },
                                                { label: "Non", value: "false" },
                                            ]}
                                            setValue={(val) =>
                                                setValue("signNeeded", val === "true")
                                            }
                                            label="Demande de signature"
                                        />

                                        <div className="flex flex-col items-center gap-1 w-full">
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
                                            title={isPending ? "Téléversement..." : "Téléverser"}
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

export default AddDocumentModal;
