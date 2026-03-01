"use client";
import SimpleInput from "@/components/ui/components/inputs/SimpleInput";
import {
    axiosGetAllEnterprises,
    axiosupdateAccountSpecimenLink,
    axiosUpdateResponsable,
} from "@repo/api";
import { TEnterprise } from "@repo/db";
import { useMutation } from "@tanstack/react-query";
import { useParams, useRouter } from "next/navigation";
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
    tauxhoraire: string;
    state: string;
    postalCode: string;
    country: string;
    tipAttribution: string;
    hireDate: any;
};

const ResponsableUpdateForm = ({ allResponsables }: { allResponsables: any }) => {
    const { id } = useParams() as { id: string };
    const router = useRouter();

    const { register, handleSubmit, setValue, reset, watch } = useForm<TForm>({
        defaultValues: {
            name: allResponsables?.name || "",
            sexe: allResponsables?.sexe || "AUTRE",
            birthDate: allResponsables?.birthDate
                ? new Date(allResponsables.birthDate).toISOString().split("T")[0]
                : "",
            email: allResponsables?.email || "",
            phone: allResponsables?.phone || "",
            job: allResponsables?.job || "",
            enterpriseId: allResponsables?.enterpriseId || "",
            matricule: allResponsables?.matricule || "",
            addressLine1: allResponsables?.addressLine1 || "",
            addressLine2: allResponsables?.addressLine2 || "",
            city: allResponsables?.city || "",
            state: allResponsables?.state || "",
            postalCode: allResponsables?.postalCode || "",
            country: allResponsables?.country || "",
            tipAttribution: allResponsables?.tipAttribution || "",
            tauxhoraire: allResponsables?.tauxhoraire || "",
            hireDate: allResponsables?.hireDate
                ? new Date(allResponsables?.hireDate).toISOString().split("T")[0]
                : "",
        },
    });
    const [enterprise, setEnterprise] = useState<TEnterprise[]>([]);
    const { mutate: updateAccount } = useMutation({
        mutationFn: ({ accountId, data }: { accountId: string; data: any }) =>
            axiosUpdateResponsable(accountId, data),
        mutationKey: ["updateAccount"],
        onSuccess: () => toast.success("Responsable modifié avec succès"),
        onSettled: () => router.back(),
        onError: (err: any) =>
            toast.error(err?.message || "Erreur lors de la mise à jour de responsable"),
    });
    const submitData = (data: any) => {
        updateAccount({
            accountId: id,
            data: {
                name: data.name,
                //@ts-ignore
                sexe: data.sexe,
                email: data.email,
                phone: data.phone,
                matricule: data.matricule,
                birthDate: new Date(data.birthDate),
                job: "RESPONSABLE",
                enterpriseId: data.enterpriseId,
                tipAttribution: data.tipAttribution,
                addressLine1: data.addressLine1,
                addressLine2: data.addressLine2,
                city: data.city,
                state: data.state,
                postalCode: data.postalCode,
                country: data.country,
                tauxhoraire: data.tauxhoraire ? parseFloat(data.tauxhoraire) : null,
                hireDate: data.hireDate ? new Date(data.hireDate) : null,

                id: id,
            },
        });
        reset();
    };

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

        const responsableName =
            //@ts-ignore
            matchedEnterprise?.responsable?.name || "Aucun responsable";
    });

    const { mutate: updatepicture } = useMutation({
        mutationKey: ["submit7shiftsToken"],
        mutationFn: axiosupdateAccountSpecimenLink,
        onSuccess: (data) => {
            //@ts-ignore
            toast.success(data?.data?.msg || "Specimen de chèque  enregistrée avec succès ! !");
        },
        onError: () => console.error("Échec de l’enregistrement du token"),
    });

    const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            const imageUrl = URL.createObjectURL(file);

            const formData = new FormData();
            formData.append("file", file);

            updatepicture({
                userid: id,
                picture: file, // ✅ send the actual File object
            });
        }
    };
    return (
        <form
            onSubmit={handleSubmit(submitData)}
            className="w-full flex flex-col rounded-2xl bg-white py-8 px-6 gap-8"
        >
            <div className="flex flex-col items-center gap-6">
                <div className="w-full flex items-center justify-center">
                    <SimpleInput
                        name="name"
                        placeholder="Nom complet"
                        register={register}
                        title="Nom complet"
                        editable={true}
                    />
                </div>

                <div className="w-full flex flex-col lg:flex-row items-center gap-5">
                    <LabeledDropdownMenu
                        buttonLabel={allResponsables?.sexe ?? "HOMME"}
                        name="sexe"
                        options={[
                            { label: "Homme", value: "HOMME" },
                            { label: "Femme", value: "FEMME" },
                            { label: "Autre", value: "AUTRE" },
                        ]}
                        setValue={setValue}
                        label="Sexe"
                        icon={true}
                        isEditable={true}
                    />
                    <SimpleInput
                        name="birthDate"
                        type="date"
                        placeholder=""
                        register={register}
                        title="Date de naissance"
                        editable={true}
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
                        editable={false}
                    />
                </div>
                <div className="w-full flex flex-col lg:flex-row items-center gap-5 ">
                    <SimpleInput
                        title="Adresse Ligne 1"
                        name="addressLine1"
                        placeholder="Adresse"
                        register={register}
                        editable={true}
                    />
                    <SimpleInput
                        title="Adresse Ligne 2"
                        name="addressLine2"
                        placeholder="Adresse"
                        register={register}
                        editable={true}
                    />
                </div>
                <div className="w-full flex flex-col lg:flex-row items-center gap-5 ">
                    <SimpleInput
                        title="Ville"
                        name="city"
                        placeholder="Ville"
                        register={register}
                        editable={true}
                    />
                    <LabeledDropdownMenu
                        buttonLabel="Sélectionner une province"
                        name="state"
                        value={allResponsables?.state}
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
                        editable={true}
                    />
                    <SimpleInput
                        title="Pays"
                        name="country"
                        placeholder="Pays"
                        register={register}
                        editable={true}
                    />
                </div>
                <div className="w-full flex flex-col lg:flex-row items-center gap-5 ">
                    <SimpleInput
                        title="Attribution du pourboires"
                        name="tipAttribution"
                        placeholder="Attribution du pourboires"
                        register={register}
                        editable={true}
                    />

                    <SimpleInput
                        title="Taux horaire"
                        name="tauxhoraire"
                        placeholder="Taux horaire"
                        register={register}
                        editable={true}
                    />
                </div>
                <div className="w-full flex flex-col lg:flex-row items-center gap-5 ">
                    <SimpleInput
                        title="Date d'embauche"
                        name="hireDate"
                        placeholder="Sélectionner une date"
                        register={register}
                        editable={true}
                        type="date"
                    />
                </div>

                <div className="w-full flex flex-col lg:flex-row items-center gap-5">
                    <LabeledDropdownMenu
                        buttonLabel={allResponsables?.enterprise?.name ?? "Non assigné"}
                        name="enterpriseId"
                        options={enterpriseOptions}
                        setValue={setValue}
                        label="Lieu de travail"
                        icon={true}
                        isEditable={true}
                    />
                    {/* <SimpleInput
                        name="job"
                        placeholder="Emploi"
                        register={register}
                        title="Emploi"
                        editable={false}
                    /> */}
                </div>

                <div className="w-full flex items-center justify-center">
                    <SimpleInput
                        name="matricule"
                        placeholder="Matricule"
                        register={register}
                        title="Matricule"
                        editable={true}
                    />
                </div>
                <h3 className="text-lg font-semibold text-gray-900">
                    Télécharger le Specimen de chèque
                </h3>

                {/* Upload new PDF */}
                <label className="inline-flex items-center gap-2 px-4 py-2 bg-green-600 text-gray-700 rounded-lg cursor-pointer hover:bg-green-700 transition-colors w-fit">
                    📤 télécharger le spécimen de chèque
                    <input
                        type="file"
                        accept=".pdf"
                        onChange={handleImageChange}
                        className="hidden"
                    />
                </label>
                {/* Download existing PDF if it exists */}
                {allResponsables?.SpecimenLink && (
                    <a
                        href={allResponsables?.SpecimenLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        download
                        className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 text-gray-700 rounded-lg hover:bg-blue-700 transition-colors w-fit"
                    >
                        📄 Télécharger le Specimen de chèque
                    </a>
                )}
            </div>

            <div className="w-full flex items-center justify-start">
                <button
                    type="submit"
                    className="mouse-over w-[200px] py-4 px-6 rounded-xl text-white bg-grey-scale-900"
                >
                    Modifier
                </button>
            </div>
        </form>
    );
};

export default ResponsableUpdateForm;
