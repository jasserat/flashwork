"use client";

import { useAuthStore } from "@/zustand/auth";
import { axiosAllusers, AxiosgetEmployeesByResponsableId } from "@repo/api"; // update this to match your actual import
import { TAccount } from "@repo/db";
import { useMutation } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import MultiSelectSearch from "./MultiSelectSearch";

const NewsRecipientSelector = ({
    selected,
    onChange,
}: {
    selected: string[];
    onChange: (ids: string[]) => void;
}) => {
    const { session } = useAuthStore();

    const [employees, setEmployees] = useState<TAccount[]>([]);
    const { mutate: getemployee, isPending: pending } = useMutation({
        mutationKey: ["getemployee"],
        mutationFn: AxiosgetEmployeesByResponsableId,
        onSettled: (data, error) => {
            if (error) {
                toast.error(error.message);
            } else if (data?.data.result) {
                setEmployees(data.data.result);
            }
        },
    });
    const { mutate: Allusers, isPending } = useMutation({
        mutationKey: ["Allusers"],
        mutationFn: axiosAllusers,
        onSettled: (data, error) => {
            if (error) {
                toast.error(error.message);
            } else if (data?.data.result) {
                setEmployees(data.data.result);
            }
        },
    });

    useEffect(() => {
        if (session?.role === "SUPER_ADMIN") {
            Allusers();
        } else {
            getemployee();
        }
    }, []);
    const employeeOptions = employees.map((emp) => ({
        //@ts-ignore
        label: `${emp.name} (${emp.enterprise?.name || "Aucune entreprise"} - ${emp.email})`,
        value: emp.id,
    }));

    return (
        <MultiSelectSearch
            label="Destinataires"
            options={employeeOptions}
            selected={selected}
            onChange={onChange}
            isLoading={pending && isPending}
            placeholder="Rechercher des employés..."
        />
    );
};

export default NewsRecipientSelector;
