"use client";
import { Checkbox } from "@headlessui/react";
import { CellContext, flexRender, getCoreRowModel, useReactTable } from "@tanstack/react-table";
import React, { useState } from "react";
import ActionComponent from "../../action/ActionComponent";
// eslint-disable-next-line @nx/enforce-module-boundaries
import CheckMark from "@/assets/icons/CheckMark";
import AddsevenshiftModal from "@/components/ui/AddsevenshiftModal";
import DeleteWarningModal from "@/components/ui/DeleteWarningModal";
import { axiosDeleteEnterprise } from "@repo/api";
import { TEnterprise } from "@repo/db";
import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";

type TProps = {
    data: TEnterprise[];
    ChangeState: any;
};

const TableComponent = ({ data, ChangeState }: TProps) => {
    const route = useRouter();
    const [selectedRows, setSelectedRows] = React.useState<Record<string, boolean>>({});
    const [selectedDelete, setSelectedDelete] = React.useState("");
    const [sevenshifts, setSevenshift] = React.useState(false);
    const [selectedsevenshifts, setselectedsevenshifts] = React.useState("");
    const [tokensevenshifts, settokensevenshifts] = React.useState("");
    const [compId, setcompId] = React.useState("");

    const handleRowSelect = (id: string) => {
        setSelectedRows((prev) => ({ ...prev, [id]: !prev[id] }));
    };
    const { mutate: deleteEnt } = useMutation({
        mutationKey: ["deleteEnts"],
        mutationFn: axiosDeleteEnterprise,
        onSettled: (data, error) => {
            if (error) {
                toast.error(error.message);
            } else if (data?.data.result) {
                //@ts-ignore
                toast.success(data?.data?.msg || "");
            }
        },
    });
    const handleDelete = () => {
        deleteEnt(selectedDelete);
        ChangeState();
    };
    const [isDeleteModalOpen, setDeleteModalOpen] = useState(false);

    const columns = [
        {
            id: "name",
            accessorKey: "name",
            header: () => (
                <div className="flex items-center gap-3">
                    <Checkbox>
                        <CheckMark className="hidden min-w-4 min-h-4 group-data-[checked]:block" />
                    </Checkbox>
                    <h3 className="font-bold text-xs text-grey-scale-600">Nom de l’entreprise</h3>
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
                    <span>{String(props.getValue())}</span>
                </div>
            ),
        },
        {
            id: "phone",
            accessorKey: "phone",
            header: () => <div className="text-xs text-grey-scale-600">Téléphone</div>,
            cell: (props: CellContext<any, any>) => <div>{props.getValue()}</div>,
        },
        {
            id: "address",
            accessorKey: "address",
            header: () => <div className="text-xs text-grey-scale-600">Adresse</div>,
            cell: (props: CellContext<any, any>) => <div>{props.getValue()}</div>,
        },
        {
            id: "action",
            header: () => <div className="text-grey-scale-600">Action</div>,
            cell: (props: CellContext<any, any>) => (
                <ActionComponent
                    detailFn={() =>
                        route.push(`/entreprises/entreprise_details/${props.row.original.id}`)
                    }
                    editFn={() =>
                        route.push(`/entreprises/edit_entreprises/${props.row.original.id}`)
                    }
                    deleteFn={() => {
                        setDeleteModalOpen(true);
                        setSelectedDelete(props.row.original.id);
                    }}
                    signFn={() => route.push("/entreprises/horaire/" + props.row.original.id)}
                    sevenShiftsFn={() => {
                        settokensevenshifts(props.row.original.sevenshift);
                        setcompId(props.row.original.companyId);
                        setselectedsevenshifts(props.row.original.id);
                        setSevenshift(true);
                    }}
                />
            ),
        },
    ];

    const table = useReactTable({
        data,
        columns,
        getCoreRowModel: getCoreRowModel(),
    });

    return (
        <>
            <AddsevenshiftModal
                setIsOpen={setSevenshift}
                isOpen={sevenshifts}
                enterpriseId={selectedsevenshifts}
                tokensevenshifts={tokensevenshifts}
                compId={compId}
            />
            <DeleteWarningModal
                name={`l'enterprise`}
                handelDelete={handleDelete}
                isOpen={isDeleteModalOpen}
                setIsOpen={setDeleteModalOpen}
            />

            <div className="overflow-x-auto">
                <table className="w-full">
                    <thead className="bg-grey-scale-50">
                        {table?.getHeaderGroups()?.map((group) => (
                            <tr key={group.id}>
                                {group.headers.map((header) => (
                                    <th key={header.id} className="py-3 px-3 text-left">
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
                        {table?.getRowModel()?.rows?.map((row) => (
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
