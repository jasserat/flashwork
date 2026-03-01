"use client";
import { axiosCreateTutorial } from "@repo/api";
import { useMutation } from "@tanstack/react-query";
import { useCallback, useEffect, useRef } from "react";
import { useForm } from "react-hook-form";
import { toast } from "react-hot-toast";
import Logo from "../../assets/icons/Logo";
import SimpleBtn from "./buttons/SimpleBtn";

type FormValues = {
    title: string;
    desc: string;
    link: string;
    enterpriseId?: string;
    file?: File; // <- not FileList anymore
};

type Props = {
    handelDelete: () => void;
    setIsOpen: (value: boolean) => void;
    isOpen: boolean;
    allResponsables: any;
};

const AddTutorialModal = ({ handelDelete, setIsOpen, isOpen, allResponsables }: Props) => {
    const closeModal = useCallback(() => {
        setIsOpen(false);
        reset();
    }, [setIsOpen]);

    const { register, handleSubmit, control, reset, setValue } = useForm<FormValues>({
        defaultValues: {
            title: "",
            desc: "",
            link: "",

            file: undefined,
        },
    });

    const { mutate, isPending } = useMutation({
        mutationKey: ["createTutorial"],
        mutationFn: async (data: FormValues) => {
            const formData = new FormData();
            // Append the JSON payload as a string field called `data`
            if (allResponsables?.enterprise?.id) {
                formData.append(
                    "data",
                    JSON.stringify({
                        title: data.title,
                        desc: data.desc,
                        enterpriseId: allResponsables?.enterprise?.id ?? "",
                    })
                );
                // Append the actual file
                if (data.file) {
                    formData.append("file", data.file);
                }
                return axiosCreateTutorial(formData);
            } else {
                formData.append(
                    "data",
                    JSON.stringify({
                        title: data.title,
                        desc: data.desc,
                    })
                );
                // Append the actual file
                if (data.file) {
                    formData.append("file", data.file);
                }
                return axiosCreateTutorial(formData);
            }
        },
        onSuccess: () => {
            toast.success("Tutoriel créé !");
            closeModal();
        },
        onError: () => toast.error("Erreur lors de la création"),
    });

    const onSubmit = (data: FormValues) => {
        mutate(data);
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
    const fileInputRef = useRef<HTMLInputElement>(null);

    return (
        <div className="z-50">
            {isOpen && (
                <>
                    <div className="fixed z-[99999] inset-0 bg-[#27A376] bg-opacity-40 blur-2xl" />
                    <div className="fixed top-0 right-0 left-0 z-[9999999] flex justify-center items-center w-full h-[calc(100%-1rem)] max-h-full overflow-y-auto">
                        <div className="relative p-4 w-full max-w-2xl max-h-full">
                            <form onSubmit={handleSubmit(onSubmit)}>
                                <div className="bg-white flex flex-col gap-6 rounded-[24px] px-7 py-6 shadow">
                                    <div className="flex justify-center">
                                        <Logo />
                                    </div>

                                    <input
                                        {...register("title")}
                                        placeholder="Titre"
                                        className="input"
                                    />
                                    <textarea
                                        {...register("desc")}
                                        placeholder="Description"
                                        className="input"
                                    />
                                    {/* <input
                                        {...register("link")}
                                        placeholder="Lien du tutoriel"
                                        className="input"
                                    />
                                    <input
                                        {...register("status", { valueAsNumber: true })}
                                        type="number"
                                        placeholder="Status"
                                        className="input"
                                    /> */}

                                    <div className="flex flex-col gap-2">
                                        <p className="font-semibold">Fichiers associés :</p>
                                        <input
                                            type="file"
                                            accept="video/*"
                                            className="hidden"
                                            ref={(e) => {
                                                fileInputRef.current = e;
                                                // This registers the field with react-hook-form
                                                register("file").ref(e);
                                            }}
                                            onChange={(e) => {
                                                const file = e.target.files?.[0];
                                                if (file) {
                                                    setValue("file", file); // ✅ set the selected file
                                                }
                                            }}
                                        />
                                        <SimpleBtn
                                            title="Ajouter un fichier"
                                            style="black"
                                            type="button"
                                            onClick={() => fileInputRef.current?.click()}
                                        />
                                    </div>

                                    <div className="flex justify-end gap-4">
                                        <SimpleBtn
                                            title="Annuler"
                                            style="grey"
                                            onClick={closeModal}
                                        />
                                        <SimpleBtn
                                            type="submit"
                                            title={isPending ? "Création..." : "Créer"}
                                            style="black"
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

export default AddTutorialModal;
