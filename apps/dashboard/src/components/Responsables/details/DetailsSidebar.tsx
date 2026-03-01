"use client";
import { axiosGetResponsableByAccountId } from "@repo/api";
import { useMutation } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import ResponsableDetailForm from "./DetailForm";

const ResonsableDetails = ({ id }: { id: string }) => {
    const [allResponsables, setAllResponsables] = useState<any>();
    const { mutate: fetchResponsables, isPending } = useMutation({
        mutationFn: axiosGetResponsableByAccountId,
        onSuccess: (data: any) => {
            setAllResponsables(data.data.result || []);
        },
        onError: (error: any) => {
            toast.error(error?.message || "Erreur lors du chargement des responsables");
        },
    });
    useEffect(() => {
        fetchResponsables(id);
    }, []);
    if (isPending) {
        return (
            <div className="w-full h-full flex items-center justify-center">
                <p>Chargement...</p>
            </div>
        );
    }
    return (
        <div className="w-full lg:w-3/4 flex flex-col rounded-2xl bg-white py-8 px-6 gap-8">
            {allResponsables && <ResponsableDetailForm allrespo={allResponsables} />}
        </div>
    );
};

export default ResonsableDetails;
