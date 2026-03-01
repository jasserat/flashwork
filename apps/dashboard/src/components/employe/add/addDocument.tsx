"use client";

import { useMutation } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";

import DocumentIcon from "@/assets/icons/DocumentIcon";
import Download from "@/assets/icons/Download";
import { axiosCreateDocument, AxiosgetProfileInfo } from "@repo/api";
import { TAccount } from "@repo/db";
import { useParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";

type FormValues = {
    file: FileList;
    name: string;
    type: string;
    signNeeded: boolean;
    status: string;
    Account: { connect: { id: string } };
    enterprise: { connect: { id: string } };
};
export enum DocumentType {
    CONTRAT_DE_TRAVAIL = "CONTRAT_DE_TRAVAIL",
    T4_RELEVE1 = "T4_RELEVE1",
}

export const DocumentTypeLabels: Record<DocumentType, string> = {
    [DocumentType.CONTRAT_DE_TRAVAIL]: "Contrat de travail",
    [DocumentType.T4_RELEVE1]: "T4 / Relevé 1",
};
export default function UploadForm({ allResponsables, setAddDocument }: any) {
    const fileInputRef = useRef<HTMLInputElement>(null);
    const params = useParams();
    const id = params?.id as string;
    const { register, handleSubmit, watch, setValue, reset } = useForm<FormValues>({
        defaultValues: {
            signNeeded: false,
            status: "PENDING",
        },
    });

    const file = watch("file")?.[0];
    const [profile, setprofile] = useState<TAccount>();

    const { mutate: getprofile } = useMutation({
        mutationKey: ["getprofiles"],
        mutationFn: AxiosgetProfileInfo,
        onSettled: (data, error) => {
            if (error) {
                toast.error(error.message);
            } else if (data?.data.result) {
                setprofile(data.data.result);
            }
        },
    });

    useEffect(() => {
        getprofile();
    }, []);
    const { mutate, isPending } = useMutation({
        mutationKey: ["uploadDocument"],
        mutationFn: axiosCreateDocument,

        onSuccess: () => {
            toast.success("Fichier téléversé !");
            reset();
        },
        onError: () => toast.error("Échec du téléversement"),
    });

    const onSubmit = (data: FormValues) => {
        if (!data.file?.[0]) return;
        const formData = new FormData();
        formData.append("file", data.file[0]);

        const payload = {
            name: data.name,
            type: data.type,
            signNeeded: data.signNeeded,
            status: data.status,

            Account: {
                connect: { id: id ?? "" },
            },
            enterprise: {
                connect: { id: allResponsables?.enterprise?.id ?? "" },
            },
        };

        formData.append("data", JSON.stringify(payload));
        mutate(formData);
    };

    return (
        <div className="bg-white w-full lg:py-10 lg:px-8 rounded-[16px]">
            <div
                onDrop={(e) => {
                    e.preventDefault();
                    if (e.dataTransfer.files?.[0]) {
                        setValue("file", e.dataTransfer.files);
                    }
                }}
                onDragOver={(e) => e.preventDefault()}
                className="border-2 border-dashed rounded-2xl flex flex-col items-center gap-4 p-6"
            >
                <DocumentIcon />
                {/* <input type="file" hidden {...register("file")} ref={fileInputRef} />
                <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="text-blue-600 underline"
                >
                    Choisir un fichier
                </button>
                {file && <p className="text-sm text-grey-scale-700">{file.name}</p>} */}
                {/* 
                <input
                    {...register("name")}
                    placeholder="Nom du document"
                    className="border px-2 py-1 rounded w-full"
                />
                <select
                    {...register("type", { required: true })}
                    className="border px-2 py-2 rounded w-full"
                >
                    <option value="">Sélectionnez un type de document</option>
                    {Object.values(DocumentType).map((type) => (
                        <option key={type} value={type}>
                            {DocumentTypeLabels[type]}
                        </option>
                    ))}
                </select>

                {/* Hardcoded for now — change if needed */}
                {/* <input type="hidden" {...register("Account.connect.id")} value="USER_ID" />
                <input type="hidden" {...register("enterprise.connect.id")} value="ENTERPRISE_ID" /> */}

                <button
                    onClick={(e) => {
                        e.preventDefault();
                        setAddDocument(true);
                    }}
                    // disabled={!file || isPending}
                    className="flex items-center mt-8 justify-center gap-2 py-3 px-4 rounded-[10px] lg:w-[250px] bg-grey-scale-900 text-white disabled:bg-grey-scale-300"
                >
                    <Download className="[&>path]:stroke-[#fff]" />
                    <span>{isPending ? "Téléversement..." : "Téléverser"}</span>
                </button>
            </div>
        </div>
    );
}
