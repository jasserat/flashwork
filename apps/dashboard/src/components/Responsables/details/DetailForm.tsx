"use client";
import SimpleInput from "@/components/ui/components/inputs/SimpleInput";
import { axiosGetAllEnterprises } from "@repo/api";
import { TEnterprise } from "@repo/db";
import { useMutation } from "@tanstack/react-query";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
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
    addressLine1: string;
    addressLine2: string;
    city: string;
    state: string;
    postalCode: string;
    country: string;
    tipAttribution: string;
    tauxhoraire: number | null;
};

const ResponsableDetailForm = ({ allrespo }: { allrespo: any }) => {
    const pathname = usePathname();

    const isEmployeeDetailsPage =
        pathname.startsWith("/employe/employe_details/") ||
        pathname.startsWith("/responsable/responsable_details");

    const account = allrespo; // Assuming one-to-one
    const { register, setValue, watch } = useForm<TForm>({
        defaultValues: {
            name: account?.name || "",
            sexe: account?.sexe || "HOMME",
            birthDate: account?.birthDate
                ? new Date(account.birthDate).toISOString().split("T")[0]
                : "",
            email: account?.email || "",
            phone: account?.phone || "",
            job: account?.job || "",
            enterpriseId: account?.enterpriseId || "",
            matricule: account?.matricule || "",
            addressLine1: account?.addressLine1 || "",
            addressLine2: account?.addressLine2 || "",
            city: account?.city || "",
            state: account?.state || "",
            postalCode: account?.postalCode || "",
            country: account?.country || "",
            tipAttribution: account?.tipAttribution || "",
            tauxhoraire: account.tauxhoraire ? parseFloat(account.tauxhoraire) : null,
        },
    });
    const [enterprise, setEnterprise] = useState<TEnterprise[]>([]);
    const [emp, setemp] = useState<any>();

    const { mutate: getEnterprise } = useMutation({
        mutationKey: ["getEnterprises"],
        mutationFn: axiosGetAllEnterprises,
        onSettled: (data, error) => {
            if (error) {
                toast.error(error.message);
            } else if (data?.data.result) {
                setEnterprise(data.data.result);
            }
        },
    });
    const selectedEnterpriseId = watch("enterpriseId");

    useEffect(() => {
        getEnterprise();
    }, []);
    const enterpriseOptions = enterprise.map((ent) => ({
        label: ent.name,
        value: ent.id,
    }));
    useEffect(() => {
        if (!selectedEnterpriseId) return;

        const matchedEnterprise = enterprise.find((ent) => ent.id === selectedEnterpriseId);
        setemp(matchedEnterprise);
    });
    return (
        <div className="flex flex-col items-center gap-6">
            <div className="w-full flex items-center justify-center">
                <SimpleInput
                    name="name"
                    placeholder="Nom complet"
                    register={register}
                    title="Nom complet"
                    editable={!isEmployeeDetailsPage}
                />
            </div>

            <div className="w-full flex flex-col lg:flex-row items-center gap-5">
                <LabeledDropdownMenu
                    buttonLabel={account.sexe ?? "HOMME"}
                    name="sexe"
                    options={[
                        { label: "Homme", value: "HOMME" },
                        { label: "Femme", value: "FEMME" },
                        { label: "Autre", value: "AUTRE" },
                    ]}
                    setValue={setValue}
                    label="Sexe"
                    icon={true}
                    isEditable={!isEmployeeDetailsPage}
                />
                <SimpleInput
                    name="birthDate"
                    type="date"
                    placeholder=""
                    register={register}
                    title="Date de naissance"
                    editable={!isEmployeeDetailsPage}
                />
            </div>

            <div className="w-full flex flex-col lg:flex-row items-center gap-5">
                <SimpleInput
                    name="email"
                    placeholder="Adresse courriel"
                    register={register}
                    title="Adresse courriel"
                    editable={!isEmployeeDetailsPage}
                />
                <SimpleInput
                    name="phone"
                    placeholder="Téléphone"
                    register={register}
                    title="Numéro de téléphone"
                    editable={!isEmployeeDetailsPage}
                />
            </div>
            <div className="w-full flex flex-col lg:flex-row items-center gap-5 ">
                <SimpleInput
                    title="Adresse Ligne 1"
                    name="addressLine1"
                    placeholder="Adresse"
                    register={register}
                    editable={!isEmployeeDetailsPage}
                />
                <SimpleInput
                    title="Adresse Ligne 2"
                    name="addressLine2"
                    placeholder="Adresse"
                    register={register}
                    editable={!isEmployeeDetailsPage}
                />
            </div>
            <div className="w-full flex flex-col lg:flex-row items-center gap-5 ">
                <SimpleInput
                    title="Ville"
                    name="city"
                    placeholder="Ville"
                    register={register}
                    editable={!isEmployeeDetailsPage}
                />
                <LabeledDropdownMenu
                    buttonLabel="Sélectionner une province"
                    name="state"
                    value={account?.state}
                    isEditable={!isEmployeeDetailsPage}
                    options={[
                        { label: "Québec", value: "Québec" },
                        { label: "Ontario", value: "Ontario" },
                        { label: "Alberta", value: "Alberta" },
                        { label: "Colombie-Britannique", value: "Colombie-Britannique" },
                        { label: "Île-du-Prince-Édouard", value: "Île-du-Prince-Édouard" },
                        { label: "Manitoba", value: "Manitoba" },
                        { label: "Nouveau-Brunswick", value: "Nouveau-Brunswick" },
                        { label: "Nouvelle-Écosse", value: "Nouvelle-Écosse" },
                        { label: "Nunavut", value: "Nunavut" },
                        { label: "Saskatchewan", value: "Saskatchewan" },
                        { label: "Terre-Neuve-et-Labrador", value: "Terre-Neuve-et-Labrador" },
                        {
                            label: "Territoires du Nord-Ouest",
                            value: "Territoires du Nord-Ouest",
                        },
                        { label: "Yukon", value: "Yukon" },
                    ]}
                    setValue={setValue}
                    label="Province"
                    icon={true}
                />
            </div>
            <div className="w-full flex flex-col lg:flex-row items-center gap-5 ">
                <SimpleInput
                    title="Code postal"
                    name="postalCode"
                    placeholder="Code postal"
                    register={register}
                    editable={!isEmployeeDetailsPage}
                />
                <SimpleInput
                    title="Pays"
                    name="country"
                    placeholder="Pays"
                    register={register}
                    editable={!isEmployeeDetailsPage}
                />
            </div>
            <div className="w-full flex flex-col lg:flex-row items-center gap-5 ">
                <SimpleInput
                    title="Attribution du pourboires"
                    name="tipAttribution"
                    placeholder="Attribution du pourboires"
                    register={register}
                    editable={!isEmployeeDetailsPage}
                />
                <SimpleInput
                    title="Taux horaire"
                    name="tauxhoraire"
                    placeholder="Taux horaire"
                    register={register}
                    editable={!isEmployeeDetailsPage}
                />
            </div>
            <div className="w-full flex flex-col lg:flex-row items-center gap-5">
                <LabeledDropdownMenu
                    buttonLabel={emp ? emp.name : "Non assigné"}
                    name="enterpriseId"
                    options={enterpriseOptions}
                    setValue={setValue}
                    label="Lieu de travail"
                    icon={true}
                    isEditable={!isEmployeeDetailsPage}
                />
                <SimpleInput
                    name="job"
                    placeholder="Emploi"
                    register={register}
                    title="Emploi"
                    editable={!isEmployeeDetailsPage}
                />
            </div>

            <div className="w-full flex items-center justify-center">
                <SimpleInput
                    name="matricule"
                    placeholder="Matricule"
                    register={register}
                    title="Matricule"
                    editable={!isEmployeeDetailsPage}
                />
            </div>
            <div className="mb-6 space-y-3">
                {account.SpecimenLink && (
                    <h3 className="text-lg font-semibold text-gray-900">
                        Télécharger le Specimen de chèque
                    </h3>
                )}

                {/* Upload new PDF */}
                {/* <label className="inline-flex items-center gap-2 px-4 py-2 bg-green-600 text-gray-700 rounded-lg cursor-pointer hover:bg-green-700 transition-colors w-fit">
                    📤 télécharger le spécimen de chèque
                    <input
                        type="file"
                        accept=".pdf"
                        onChange={handleFileChange}
                        className="hidden"
                    />
                </label> */}
                {/* Download existing PDF if it exists */}
                {account?.SpecimenLink && (
                    <a
                        href={account?.SpecimenLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        download
                        className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 text-gray-700 rounded-lg hover:bg-blue-700 transition-colors w-fit"
                    >
                        📄 Télécharger le Specimen de chèque
                    </a>
                )}
            </div>
        </div>
    );
};

export default ResponsableDetailForm;
