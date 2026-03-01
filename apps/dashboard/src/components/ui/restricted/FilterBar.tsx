"use client";

import { useAuthStore } from "@/zustand/auth";
import { axiosGetAllEnterprises } from "@repo/api";
import { TEnterprise } from "@repo/db";
import { useMutation } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import { SearchTextBox } from "../components/inputs/search";
import LabeledDropdownMenu from "../dropDown/LabelDropDown";

type TProps = {
    filter?: boolean;
    job?: boolean;
    placeholder?: string;
    onSearchChange?: (value: string) => void;
    onEnterpriseChange?: (enterpriseId: string | null) => void;
    onStatusChange?: (status: string | null) => void;
};

const FilterBar = ({
    filter = true,
    job = true,
    placeholder,
    onSearchChange,
    onEnterpriseChange,
    onStatusChange,
}: TProps) => {
    const [enterprise, setEnterprise] = useState<TEnterprise[]>([]);
    const { session } = useAuthStore();

    const { mutate: getEnterprise } = useMutation({
        mutationKey: ["getEnterprises"],
        mutationFn: axiosGetAllEnterprises,
        onSettled: (data, error) => {
            if (error) {
                console.error(error);
            } else if (data?.data.result) {
                setEnterprise(data.data.result);
            }
        },
    });

    useEffect(() => {
        getEnterprise();
    }, []);

    const enterpriseOptions = [
        { label: "Toutes les entreprises", value: "" },
        ...enterprise.map((ent) => ({
            label: ent.name,
            value: ent.id,
        })),
    ];

    const statutsOptions = [
        { label: "Tous les statuts ", value: "" },
        { label: "En attente", value: "PENDING" },
        { label: "Disponible", value: "AVAILABLE" },
        // { label: "Bloquée", value: "BLOCKED" },
    ];

    return (
        <div className="w-full flex flex-col lg:flex-row items-center gap-4 my-4">
            <SearchTextBox
                placeholder={placeholder ?? "Rechercher"}
                container={{ className: filter ? "w-full lg:w-2/3" : "w-full" }}
                onChange={(e) => onSearchChange?.(e.target.value)}
            />
            {filter && (
                <div className="w-full lg:w-1/2 flex items-center gap-4 relative">
                    {session?.role === "SUPER_ADMIN" && (
                        <LabeledDropdownMenu
                            buttonLabel="Toutes les entreprises"
                            name="enterprise"
                            options={enterpriseOptions}
                            setValue={(name, val) => onEnterpriseChange?.(val || null)}
                        />
                    )}
                    {/* <LabeledDropdownMenu
                        buttonLabel="Statut"
                        name="statuts"
                        options={statutsOptions}
                        setValue={(name, val) => onStatusChange?.(val || null)}
                    /> */}
                </div>
            )}
        </div>
    );
};

export default FilterBar;
