"use client";
import { Checkbox } from "@headlessui/react";
import {
    CellContext,
    Column,
    ColumnSort,
    flexRender,
    getCoreRowModel,
    getSortedRowModel,
    useReactTable,
} from "@tanstack/react-table";
import React, { useEffect, useState } from "react";
import ActionComponent from "../../action/ActionComponent";
// eslint-disable-next-line @nx/enforce-module-boundaries
import CheckMark from "@/assets/icons/CheckMark";
import { FilterTable } from "@/assets/icons/FilterTable";
import AddsevenshiftModalUserIdAdmin from "@/components/ui/AddsevenshiftModalUserIdAdmin";
import UnrestrictUserModal from "@/components/ui/RestrictUserModal copy";
import { axiosDeleteUser, axiosRestrictAccountAdmin } from "@repo/api";
import { TAccount } from "@repo/db";
import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import DeleteWarningModal from "../../ui/DeleteWarningModal";

const TableComponent = ({
    data,
    onChange,
    setreupload,
    reupload,
}: {
    data: TAccount[];
    onChange: (value: Record<string, boolean>) => void;
    setreupload: any;
    reupload: boolean;
}) => {
    const [selectedRows, setSelectedRows] = React.useState<Record<string, boolean>>({});
    const [isDeleteModalOpen, setDeleteModalOpen] = useState(false);
    const [deletefocus, setdeletefocus] = useState("");
    const [idsevenshifts, setidsevenshifts] = React.useState("");
    const [idUsersevenSHift, setidUsersevenSHift] = React.useState("");

    const [sevenshifts, setSevenshift] = React.useState(false);

    const [sorting, setSorting] = useState<ColumnSort[]>([]);
    const route = useRouter();

    const handleRowSelect = (id: string) => {
        setSelectedRows((prev) => ({ ...prev, [id]: !prev[id] }));
    };

    const openDeleteModal = (id: string) => {
        setDeleteModalOpen(true);
        setdeletefocus(id);
    };
    const { mutate: deleteemp } = useMutation({
        mutationFn: axiosDeleteUser,
        onSuccess: (data: any) => {
            toast.success(data.data.msg);
        },
        onError: (error: any) => {
            toast.error(error?.message);
        },
    });

    const handleDelete = () => {
        console.log("delete clicked");
        deleteemp(deletefocus);
    };
    const [showRestrictModal, setShowRestrictModal] = useState(false);
    const [focusedrestUser, setfocusedrestUser] = useState<any>(); // Add <any> for typing

    useEffect(() => {
        onChange(selectedRows);
    }, [selectedRows]);

    const { mutate: updateAccount } = useMutation({
        mutationFn: axiosRestrictAccountAdmin,
        mutationKey: ["updateEmployee"],
        onSuccess: () => {
            toast.success("Employé restreint avec succès");
            setreupload(!reupload);
        },
        onError: (err: any) =>
            toast.error(err?.message || "Erreur lors de la mise à jour de l'employé"),
    });
    const handleRestrictUser = () => {
        if (!focusedrestUser) return;
        updateAccount({
            data: {
                //@ts-ignore
                id: focusedrestUser.id,
                status: "AVAILABLE",
                blockedReason: "",
            },
        });
        setShowRestrictModal(false);
    };

    const columns = [
        {
            id: "name",
            accessorKey: "name",
            header: ({ column }: { column: Column<TAccount, unknown> }) => (
                <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                        <Checkbox
                            checked={Object.keys(selectedRows).length === data.length}
                            onChange={() => {
                                if (Object.keys(selectedRows).length === data.length) {
                                    setSelectedRows({});
                                } else {
                                    const newSelectedRows = data.reduce(
                                        (acc, row) => ({ ...acc, [row.id]: true }),
                                        {}
                                    );
                                    setSelectedRows(newSelectedRows);
                                }
                            }}
                            className="group min-w-6 min-h-6 rounded-lg bg-grey-scale-50 p-1 ring-1 ring-primary-500 ring-inset data-[checked]:bg-primary-500"
                        >
                            <CheckMark className="hidden min-w-4 min-h-4 group-data-[checked]:block" />
                        </Checkbox>
                        <h3
                            className="font-bold text-xs  text-grey-scale-600"
                            onClick={column.getToggleSortingHandler()}
                        >
                            Nom de l’employé
                        </h3>
                    </div>
                    <FilterTable
                        className="cursor-pointer hover:bg-grey-scale-200 w-[20px] h-[20px] rounded-lg"
                        onClick={column.getToggleSortingHandler()}
                    />
                </div>
            ),
            cell: (props: CellContext<any, any>) => (
                <div className="flex items-center gap-3">
                    <Checkbox
                        checked={!!selectedRows[props.row.original.id]}
                        onChange={() => handleRowSelect(props.row.original.id)}
                        className="group min-w-6 min-h-6 rounded-lg bg-grey-scale-50 p-1 ring-1 ring-primary-500 ring-inset data-[checked]:bg-primary-500"
                    >
                        <CheckMark className="hidden min-w-4 min-h-4 group-data-[checked]:block" />
                    </Checkbox>
                    <span>{String(props.getValue()).padStart(5, "0")}</span>
                </div>
            ),
        },
        {
            id: "phone",
            accessorKey: "phone",
            header: () => <div className="text-start text-xs text-grey-scale-600">Téléphone</div>,
            cell: (props: CellContext<any, any>) => <p>{props.getValue()}</p>,
        },
        {
            id: "matricule",
            accessorKey: "matricule",
            header: () => <div className="text-start text-xs text-grey-scale-600">Matricule</div>,
            cell: (props: CellContext<any, any>) => <p>{props.getValue() || "N/A"}</p>,
        },
        {
            id: "company",
            header: () => <div className="text-start text-xs text-grey-scale-600">Entreprise</div>,
            cell: (props: CellContext<TAccount, any>) => (
                //@ts-ignore
                <p>{props.row.original?.enterprise?.name || "N/A"}</p>
            ),
        },
        {
            id: "emplois",
            header: () => <div className="text-start text-xs text-grey-scale-600">Emplois</div>,
            cell: (props: CellContext<TAccount, any>) => <p>{props.row.original.job || "N/A"}</p>,
        },
        {
            id: "Raison",
            header: () => <div className="text-start text-xs text-grey-scale-600">Raison</div>,
            cell: (props: CellContext<TAccount, any>) => (
                // <p>{props.row.original?.blockedReason || "N/A"}</p>
                <p>{ "N/A"}</p>
            ),
        },
        {
            id: "action",
            header: () => <div className="text-start text-grey-scale-600">Action</div>,
            cell: (props: CellContext<any, any>) => {
                const id = props.row.original.id;

                return (
                    <ActionComponent
                        detailFn={() => route.push("/employe/employe_details/" + id)}
                        editFn={() => route.push("/employe/update_employe/" + id)}
                        deleteFn={() => {
                            openDeleteModal(id);
                        }}
                        handleRestrictUser={() => {
                            setfocusedrestUser(props.row.original);
                            setShowRestrictModal(true);
                        }}
                        // signFn={() => route.push("/employe/horaire/" + id)}
                        // sevenShiftsFn={() => {
                        //     setidsevenshifts(props.row.original.sevenshiftUserId);
                        //     setidUsersevenSHift(props.row.original.id);
                        //     setSevenshift(true);
                        // }}
                    />
                );
            },
        },
    ];

    const table = useReactTable({
        data,
        columns,
        state: {
            sorting,
        },
        onSortingChange: setSorting,
        getCoreRowModel: getCoreRowModel(),
        getSortedRowModel: getSortedRowModel(),
    });

    return (
        <>
            <AddsevenshiftModalUserIdAdmin
                setIsOpen={setSevenshift}
                isOpen={sevenshifts}
                enterpriseId={""}
                sevenshiftUserIdUsed={idsevenshifts}
                userId={idUsersevenSHift}
            />
            <DeleteWarningModal
                name={`l'employé`}
                handelDelete={handleDelete}
                isOpen={isDeleteModalOpen}
                setIsOpen={setDeleteModalOpen}
            />
            <UnrestrictUserModal
                isOpen={showRestrictModal}
                setIsOpen={setShowRestrictModal}
                //@ts-ignore
                name={focusedrestUser?.name || ""}
                handleUnrestrict={handleRestrictUser}
            />
            <div className="overflow-x-auto">
                <table className="w-full">
                    <thead className="w-full bg-grey-scale-50">
                        {table.getHeaderGroups().map((headerGroup) => (
                            <tr key={headerGroup.id}>
                                {headerGroup.headers.map((header) => (
                                    <th key={header.id} className="py-3 px-3">
                                        {flexRender(
                                            header.column.columnDef.header,
                                            header.getContext()
                                        )}
                                    </th>
                                ))}
                            </tr>
                        ))}
                    </thead>
                    <tbody className="divide-y divide-grey-scale-200">
                        {table.getRowModel().rows.map((row) => (
                            <tr key={row.id} className="hover:bg-grey-scale-25">
                                {row.getVisibleCells().map((cell) => (
                                    <td key={cell.id} className="py-4 px-3">
                                        {flexRender(cell.column.columnDef.cell, cell.getContext())}
                                    </td>
                                ))}
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </>
    );
};

export default TableComponent;
