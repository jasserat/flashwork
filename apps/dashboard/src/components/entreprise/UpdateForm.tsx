"use client";

import SimpleInput from "@/components/ui/components/inputs/SimpleInput";
import { axiosUpdateEnterprise } from "@repo/api";
import { TCreateEnterpriseInput, TEnterprise } from "@repo/db";
import { useMutation } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";

type TProps = {
    enterprise: TEnterprise;
};

const UpdateEnterpriseForm = ({ enterprise }: TProps) => {
    const { register, handleSubmit, reset, setValue } = useForm();
    const [isSelected, setIsSelected] = useState<"general" | "document">("general");

    const { mutate: updateEnterprise, isPending } = useMutation({
        mutationFn: ({ id, data }: { id: string; data: TCreateEnterpriseInput }) =>
            axiosUpdateEnterprise(id, data),
        mutationKey: ["updateEnterprise"],
        onSuccess: () => {
            toast.success("Entreprise mise à jour avec succès !");
        },
        onError: (error: any) => {
            toast.error(error.message || "Erreur lors de la mise à jour de l'entreprise");
        },
    });

    // ✅ Correctly define submitData
    const submitData = (data: any) => {
        updateEnterprise({
            id: enterprise.id,
            data: {
                name: data.name,
                phone: data.phone,
                email: data.email,
                address: data.address,
                registrationNumber: data.registrationNumber,
            },
        });
    };

    useEffect(() => {
        if (enterprise) {
            setValue("name", enterprise.name || "");
            setValue("phone", enterprise.phone || "");
            setValue("email", enterprise.email || "");
            setValue("address", enterprise.address || "");
            setValue("registrationNumber", enterprise.registrationNumber || "");
        }
    }, [enterprise, setValue]);

    return (
        <form
            onSubmit={handleSubmit(submitData)}
            className="w-full flex flex-col rounded-2xl bg-white px-6 gap-8"
        >
            <div className="flex items-center gap-4">
                <span
                    className={`cursor-pointer py-3 transition-all duration-300 ease-in-out ${
                        isSelected === "general"
                            ? "font-bold text-sm font-Nunito border-b-2 border-primary-500 text-primary-500"
                            : "font-semibold text-sm font-Nunito text-grey-scale-600"
                    }`}
                    onClick={() => setIsSelected("general")}
                >
                    Général
                </span>
                {/* <span
                    className={`cursor-pointer py-3 transition-all duration-300 ease-in-out ${
                        isSelected === "document"
                            ? "font-bold text-sm font-Nunito border-b-2 border-primary-500 text-primary-500"
                            : "font-semibold text-sm font-Nunito text-grey-scale-600"
                    }`}
                    onClick={() => setIsSelected("document")}
                >
                    Documents
                </span> */}
            </div>

            <div className="flex flex-col items-center gap-6">
                <div className="w-full flex items-center justify-center">
                    <SimpleInput
                        name="name"
                        placeholder="Nom de l'entreprise"
                        register={register}
                        title="Nom de l'entreprise"
                    />
                </div>

                <div className="w-full flex flex-col lg:flex-row items-center gap-5">
                    <SimpleInput
                        name="phone"
                        placeholder="Numéro de téléphone"
                        register={register}
                        title="Téléphone"
                    />
                    <SimpleInput
                        name="email"
                        placeholder="Adresse courriel"
                        register={register}
                        title="Email"
                    />
                </div>

                <div className="w-full flex flex-col lg:flex-row items-center gap-5">
                    <SimpleInput
                        name="address"
                        placeholder="Adresse complète"
                        register={register}
                        title="Adresse"
                    />
                    <SimpleInput
                        name="registrationNumber"
                        placeholder="Numéro d'enregistrement"
                        register={register}
                        title="Numéro d'enregistrement"
                    />
                </div>
            </div>

            <div className="w-full flex items-center justify-start">
                <button
                    type="submit"
                    className="mouse-over w-[200px] py-4 px-6 rounded-xl text-white bg-primary-500 disabled:opacity-50"
                    disabled={isPending}
                >
                    {isPending ? "Mise à jour..." : "Mettre à jour"}
                </button>
            </div>
        </form>
    );
};

export default UpdateEnterpriseForm;
