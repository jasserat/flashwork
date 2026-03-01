"use client";
import SimpleInput from "@/components/ui/components/inputs/SimpleInput";
import { useState } from "react";
import LabeledDropdownMenu from "../../ui/dropDown/LabelDropDown";
type TForm = {
    name: string;
    sexe: "HOMME" | "FEMME" | "AUTRE";
    birthDate: string;
    email: string;
    phone: string;
    job: string;
    enterpriseId: string;
    matricule: string;
};
export const EmployeUpdateForm = ({
    account,
    setValue,
    register,
    watch,
    enterpriseOptions,
}: {
    account: any;
    setValue: any;
    register: any;
    watch: any;
    enterpriseOptions: any;
}) => {
    const [isSelected, setIsSelected] = useState<"general" | "document">("general");
    if (!account) {
        return null; // or show skeleton/loading UI
    }
    return (
        <div className="w-full lg:w-3/4 flex flex-col rounded-2xl bg-white py-8 px-6 gap-8">
            <div className="flex items-center gap-4  ">
                <span
                    className={`cursor-pointer py-3 transition-all duration-300 ease-in-out ${
                        isSelected === "general"
                            ? "font-bold text-sm font-Nunito border-b-2 border-primary-500 text-primary-500"
                            : "font-semibold text-sm font-Nunito text-grey-scale-600"
                    } `}
                    onClick={() => setIsSelected("general")}
                >
                    Général
                </span>
                {/* <span
                    className={`cursor-pointer py-3 transition-all duration-300 ease-in-out ${
                        isSelected === "document"
                            ? "font-bold text-sm font-Nunito border-b-2 border-primary-500 text-primary-500"
                            : "font-semibold text-sm font-Nunito text-grey-scale-600"
                    } `}
                    onClick={() => setIsSelected("document")}
                >
                    Documents
                </span> */}
            </div>
            <div className="flex flex-col items-center gap-6">
                <div className="w-full flex items-center justify-center">
                    <SimpleInput
                        name="name"
                        placeholder="Nom complet"
                        register={register}
                        title="Nom complet"
                    />
                </div>

                <div className="w-full flex flex-col lg:flex-row items-center gap-5">
                    <LabeledDropdownMenu
                        buttonLabel={account?.sexe ?? "HOMME"}
                        name="sexe"
                        options={[
                            { label: "Homme", value: "HOMME" },
                            { label: "Femme", value: "FEMME" },
                            { label: "Autre", value: "AUTRE" },
                        ]}
                        setValue={setValue}
                        label="Sexe"
                        icon={true}
                    />
                    <SimpleInput
                        name="birthDate"
                        type="date"
                        placeholder=""
                        register={register}
                        title="Date de naissance"
                    />
                </div>

                <div className="w-full flex flex-col lg:flex-row items-center gap-5">
                    <SimpleInput
                        name="email"
                        placeholder="Adresse courriel"
                        register={register}
                        title="Adresse courriel"
                        editable={false}
                    />
                    <SimpleInput
                        name="phone"
                        placeholder="Téléphone"
                        register={register}
                        title="Numéro de téléphone"
                    />
                </div>

                <div className="w-full flex flex-col lg:flex-row items-center gap-5">
                    <LabeledDropdownMenu
                        buttonLabel={account?.enterprise?.name ?? "Non assigné"}
                        name="enterpriseId"
                        options={enterpriseOptions}
                        setValue={setValue}
                        label="Lieu de travail"
                        icon={true}
                    />
                    <SimpleInput
                        name="job"
                        placeholder="Emploi"
                        register={register}
                        title="Emploi"
                        editable={false}
                    />
                </div>

                <div className="w-full flex items-center justify-center">
                    <SimpleInput
                        name="matricule"
                        placeholder="Matricule"
                        register={register}
                        title="Matricule"
                        editable={false}
                    />
                </div>
            </div>
        </div>
    );
};
