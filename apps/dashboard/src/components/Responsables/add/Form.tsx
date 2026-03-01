"use client";
import SimpleInput from "@/components/ui/components/inputs/SimpleInput";
import { axiosCreateAccountByAdmin, axiosGetAllEnterprises } from "@repo/api";
import { TEnterprise } from "@repo/db";
import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import LabeledDropdownMenu from "../../ui/dropDown/LabelDropDown";
const generateRandomPassword = (length = 12) => {
    const charset =
        "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*()-_=+[]{};:,.<>?";
    return Array.from({ length }, () =>
        charset.charAt(Math.floor(Math.random() * charset.length))
    ).join("");
};

const ResponsableAddForm = () => {
    const router = useRouter();
    const { register, handleSubmit, setValue, reset, watch } = useForm();

    const submitData = (data: any) => {
        const age = calcAge(data.birthDate);
        if (!age) {
            toast.error("La date de naissance est requise.");
            return;
        }
        if (age < 14) {
            toast.error("La personne responsable doit être âgée d’au moins 14 ans.");
            return;
        }
        mutate({
            ...data,
            birthDate: new Date(data.birthDate).toISOString(),

            tauxhoraire: data.tauxhoraire ? parseFloat(data.tauxhoraire) : null,
            hireDate: new Date(data.hireDate),
            password: generateRandomPassword(),
            job: "Responsable",
            enterpriseId: data.enterpriseId,
        });
    };
    const [enterprise, setEnterprise] = useState<TEnterprise[]>([]);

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
    const { mutate } = useMutation({
        mutationFn: axiosCreateAccountByAdmin,
        mutationKey: ["createClient"],
        onSuccess: (data) => {
            toast.success("Responsable ajouté avec succès");

            router.back();
            reset();
        },
    });

    useEffect(() => {
        getEnterprise();
    }, []);
    const enterpriseOptions = enterprise.map((ent) => ({
        label: ent.name,
        value: ent.id,
    }));
    // helper — keep it near your form component
    function calcAge(dateLike?: string) {
        if (!dateLike) return null;
        const d = new Date(dateLike);
        if (Number.isNaN(d.getTime())) return null;
        const today = new Date();
        let age = today.getFullYear() - d.getFullYear();
        const m = today.getMonth() - d.getMonth();
        if (m < 0 || (m === 0 && today.getDate() < d.getDate())) age--;
        return age;
    }
    const birthDate = watch?.("birthDate");
    const age = calcAge(birthDate);
    return (
        <form
            onSubmit={handleSubmit(submitData)}
            className="w-full flex flex-col rounded-2xl bg-white py-8 px-6 gap-8"
        >
            <div className="flex flex-col items-center gap-6">
                <div className="w-full flex items-center justify-center">
                    <SimpleInput
                        name="name"
                        placeholder="Votre nom complet"
                        register={register}
                        title="Nom complet"
                    />
                </div>
                <div className="w-full flex flex-col lg:flex-row items-center gap-5 ">
                    <LabeledDropdownMenu
                        buttonLabel="Sexe"
                        name="sexe"
                        options={[
                            { label: "Homme", value: "HOMME" },
                            { label: "femme", value: "FEMME" },
                            { label: "autre", value: "AUTRE" },
                        ]}
                        setValue={setValue}
                        label="Sexe"
                        icon={true}
                    />
                    <SimpleInput
                        name="email"
                        placeholder="Votre adresse courriel"
                        register={register}
                        title="Adresse courriel"
                    />
                </div>
                <div className="w-full">
                    {age !== null && age < 14 && (
                        <div className="mb-3 rounded-md border border-amber-300 bg-amber-50 p-3 text-sm">
                            C’est à partir de l’âge de <strong>14 ans</strong> qu’une personne peut
                            commencer à travailler au Québec. Source :{" "}
                            <a
                                href="https://www.cnesst.gouv.qc.ca/fr/conditions-travail/statuts-particuliers/travail-jeunes/travailleuses-travailleurs-14-ans-plus"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="underline"
                            >
                                CNESST — Travailleuses et travailleurs de 14 ans et plus
                            </a>
                        </div>
                    )}

                    <SimpleInput
                        name="birthDate"
                        placeholder="Votre date de naissance"
                        register={register}
                        type="Date"
                        title="Date de naissance"
                        // prevent future dates
                        inputProps={{ max: new Date().toISOString().split("T")[0] }}
                    />
                </div>
                <div className="w-full flex flex-col lg:flex-row items-center gap-5 ">
                    <SimpleInput
                        name="phone"
                        placeholder="Votre numéro de téléphone"
                        register={register}
                        title="Numéro de téléphone"
                    />
                    <SimpleInput
                        title="Adresse Ligne 1"
                        name="addressLine1"
                        placeholder="Adresse"
                        register={register}
                        editable={true}
                    />
                </div>
                <div className="w-full flex flex-col lg:flex-row items-center gap-5 ">
                    <SimpleInput
                        title="Adresse Ligne 2"
                        name="addressLine2"
                        placeholder="Adresse"
                        register={register}
                        editable={true}
                    />
                    <SimpleInput
                        title="Ville"
                        name="city"
                        placeholder="Ville"
                        register={register}
                        editable={true}
                    />
                </div>
                <div className="w-full flex flex-col lg:flex-row items-center gap-5 ">
                    <LabeledDropdownMenu
                        buttonLabel="Sélectionner une province"
                        name="state"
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
                    <SimpleInput
                        title="Code postal"
                        name="postalCode"
                        placeholder="Code postal"
                        register={register}
                        editable={true}
                    />
                </div>
                <div className="w-full flex flex-col lg:flex-row items-center gap-5 ">
                    <SimpleInput
                        title="Pays"
                        name="country"
                        placeholder="Pays"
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
                    <LabeledDropdownMenu
                        buttonLabel="Lieu de travail"
                        name="enterpriseId"
                        options={enterpriseOptions}
                        setValue={setValue}
                        label="Lieu de travail"
                        icon={true}
                    />
                </div>

                <div className="w-full flex items-center justify-center">
                    <SimpleInput
                        name="matricule"
                        placeholder="15616516315"
                        register={register}
                        title="Matricule"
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

export default ResponsableAddForm;
