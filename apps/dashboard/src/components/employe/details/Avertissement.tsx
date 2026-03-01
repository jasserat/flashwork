"use client";

import Delete from "@/assets/icons/Delete";
import AddWarningModal from "@/components/ui/AddWarnings";
import DeleteWarningModal from "@/components/ui/DeleteWarningModal";
import { axiosDeleteWrittenWarning, axiosGetWrittenWarningsByAccountId } from "@repo/api";
import { TWrittenWarning } from "@repo/db";
import { useMutation } from "@tanstack/react-query";
import classNames from "classnames";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";

const Avertissement = ({ accountId }: any) => {
    const [showModal, setShowModal] = useState(false);
    const [isDeleteModalOpen, setDeleteModalOpen] = useState(false);

    const [Warning, setWarning] = useState<TWrittenWarning[]>([]);
    const [deletefocus, setdeletefocus] = useState("");

    const { mutate: fetchWarnings, isPending } = useMutation({
        mutationFn: axiosGetWrittenWarningsByAccountId,
        onSuccess: (data: any) => {
            setWarning(data.data.result || []);
        },
        onError: (error: any) => {
            toast.error(error?.message || "Erreur lors du chargement des Avertissements");
        },
    });

    useEffect(() => {
        if (accountId) {
            fetchWarnings(accountId);
        }
    }, [accountId, showModal, isDeleteModalOpen]);
    const { mutate: deleteemp } = useMutation({
        mutationFn: axiosDeleteWrittenWarning,
        onSuccess: (data: any) => {
            toast.success(data.data.msg || "Avertissement supprimé avec succès");
        },
        onError: (error: any) => {
            toast.error(error?.message);
        },
    });
    const handleDelete = () => {
        deleteemp(deletefocus);
    };
    return (
        <div className="w-full lg:w-3/4 flex flex-col rounded-2xl bg-white py-8 px-6 gap-8">
            <AddWarningModal isOpen={showModal} setIsOpen={setShowModal} />
            <DeleteWarningModal
                name={`Avertissements`}
                handelDelete={handleDelete}
                isOpen={isDeleteModalOpen}
                setIsOpen={setDeleteModalOpen}
            />

            <div className="flex items-center justify-between">
                <h2 className="text-lg font-bold">Avertissements</h2>
                <button
                    onClick={() => setShowModal(true)}
                    className="bg-primary-500 text-white px-4 py-2 rounded-md text-sm font-medium"
                >
                    Ajouter un avertissement
                </button>
            </div>

            <table className="min-w-full text-sm border border-gray-200">
                <thead className="bg-gray-100">
                    <tr>
                        <th className="p-2 text-left">Nom</th>
                        <th className="p-2 text-left">Description</th>
                        <th className="p-2 text-left">Date</th>
                        <th className="p-2 text-left">Action</th>
                    </tr>
                </thead>
                <tbody>
                    {isPending ? (
                        <tr>
                            <td colSpan={4} className="text-center p-4">
                                Chargement...
                            </td>
                        </tr>
                    ) : Warning?.length ? (
                        Warning.map((warn: any) => (
                            <tr key={warn.id} className="border-t border-gray-200">
                                <td className="p-2">{warn.title}</td>
                                <td className="p-2">{warn.description}</td>
                                <td className="p-2">
                                    {new Date(warn.createdAt).toLocaleDateString()}
                                </td>
                                <td className="p-2">
                                    <div>
                                        <div
                                            onClick={() => {
                                                setdeletefocus(warn.id);
                                                setDeleteModalOpen(true);
                                            }}
                                            className={classNames(
                                                "p-2 rounded-xl mouse-over w-[35px]",
                                                "bg-red"
                                            )}
                                        >
                                            <Delete />
                                        </div>
                                    </div>
                                </td>
                            </tr>
                        ))
                    ) : (
                        <tr>
                            <td colSpan={4} className="text-center p-4">
                                Aucun avertissement trouvé.
                            </td>
                        </tr>
                    )}
                </tbody>
            </table>
        </div>
    );
};

export default Avertissement;
