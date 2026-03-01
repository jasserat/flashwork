"use client";

import { useAuthStore } from "@/zustand/auth";
import { axiosCreateDocument, axiosdragdropgetAccount } from "@repo/api"; // <-- adapt to your path
import { useMutation } from "@tanstack/react-query";
import classNames from "classnames";
import { useCallback } from "react";
import { useDropzone } from "react-dropzone";
import toast from "react-hot-toast";
import DocumentIcon from "../../assets/icons/DocumentIcon";
import Download from "../../assets/icons/Download";

const UploadPage = () => {
    const { session } = useAuthStore();
    const { mutate: uploadDocument, isPending } = useMutation({
        mutationKey: ["uploadDocument"],
        mutationFn: axiosCreateDocument,
        onSuccess: () => {
            toast.success("Fichier téléversé !");
        },
        onError: () => {
            toast.error("Échec du téléversement");
        },
    });

    const onDrop = useCallback(
        async (acceptedFiles: File[]) => {
            for (const file of acceptedFiles) {
                try {
                    // Step 1: Extract accountId from filename (before ".pdf" or any extension)
                    const fileNameWithoutExtension = file.name.split(".")[0];
                    const accountId = fileNameWithoutExtension;

                    if (!accountId) {
                        toast.error(`Nom de fichier invalide: ${file.name}`);
                        continue;
                    }

                    // Step 2: Fetch user info using extracted accountId
                    const { data: accountInfo } = await axiosdragdropgetAccount(accountId);

                    if (!accountInfo) {
                        toast.error(`Aucun utilisateur trouvé pour: ${accountId}`);
                        continue;
                    }

                    // Step 3: Prepare upload payload
                    const formData = new FormData();

                    const payload = {
                        name: file.name,
                        type: "T4_RELEVE1",
                        signNeeded: false,
                        status: "PENDING",
                        Account: {
                            connect: { id: accountInfo.result.id },
                        },
                        enterprise: {
                            //@ts-ignore
                            connect: { id: accountInfo.result?.enterpriseId ?? "" },
                        },
                    };

                    formData.append("file", file);
                    formData.append("data", JSON.stringify(payload));

                    // Step 4: Upload the document
                    uploadDocument(formData);
                } catch (error) {
                    console.error(error);
                    toast.error(`Erreur lors de l'upload de ${file.name}`);
                }
            }
        },
        [uploadDocument]
    );

    const { getRootProps, getInputProps, isDragActive } = useDropzone({
        onDrop,
        multiple: true,
        accept: { "application/pdf": [".pdf"], "image/*": [] }, // adjust if needed
    });

    return (
        <div className={classNames("p-8 h-full w-full", "bg-grey-scale-50")}>
            <div className="bg-white py-10 px-8 rounded-[16px]">
                <div
                    {...getRootProps()}
                    className={classNames(
                        "bg-white rounded-2xl w-full h-full flex items-center justify-center",
                        "border-2 border-dashed border-grey-scale-400 cursor-pointer pb-8",
                        isDragActive && "border-primary-500"
                    )}
                >
                    <input {...getInputProps()} />

                    <div className="flex flex-col items-center gap-8 pt-7">
                        <DocumentIcon />
                        <h4 className="font-bold text-xl font-Nunito text-grey-scale-900">
                            {isDragActive
                                ? "Relâchez vos fichiers ici..."
                                : "Glisser ou télécharger un fichier"}
                        </h4>
                        <button
                            disabled
                            className="flex items-center mt-4 justify-center gap-2 py-3 rounded-[10px] w-[250px]  bg-grey-scale-900 text-white"
                        >
                            <Download className="[&>path]:stroke-[#fff]" />
                            <span>Téléverser</span>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default UploadPage;
