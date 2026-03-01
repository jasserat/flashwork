"use client";

import SimpleInput from "@/components/ui/components/inputs/SimpleInput";
import { axiosCreateEnterprise } from "@repo/api";
import { useMutation } from "@tanstack/react-query";
import { useState } from "react";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";

const AddEnterpriseForm = () => {
    const { register, handleSubmit, reset } = useForm();
    const [isSelected, setIsSelected] = useState<"general" | "document">("general");

    const { mutate: createEnterprise } = useMutation({
        mutationFn: axiosCreateEnterprise,
        mutationKey: ["createEnterprise"],
        onSuccess: () => {
            toast.success("Entreprise ajoutée avec succès !");
            reset();
        },
        onError: (error: any) => {
            toast.error(error.message || "Erreur lors de l'ajout de l'entreprise");
        },
    });

    const submitData = (data: any) => {
        createEnterprise({
            name: data.name,
            phone: data.phone,
            email: data.email,
            address: data.address,
            registrationNumber: data.registrationNumber,
        });
    };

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
                    className="mouse-over w-[200px] py-4 px-6 rounded-xl text-white bg-grey-scale-900"
                >
                    Ajouter
                </button>
            </div>
        </form>
    );
};

export default AddEnterpriseForm;
