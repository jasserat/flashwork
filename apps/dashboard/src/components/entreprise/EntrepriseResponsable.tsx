"use client";
import { Checkbox } from "@headlessui/react";
import { CellContext, flexRender, getCoreRowModel, useReactTable } from "@tanstack/react-table";
import React, { useState } from "react";
// eslint-disable-next-line @nx/enforce-module-boundaries
import CheckMark from "@/assets/icons/CheckMark";
import { useRouter } from "next/navigation";
import ActionComponent from "../action/ActionComponent";
import DeleteWarningModal from "../ui/DeleteWarningModal";

const EntrepriseResponsable = ({ Ent }: { Ent: any }) => {
    const [selectedRows, setSelectedRows] = React.useState<Record<string, boolean>>({});
    const [isDeleteModalOpen, setDeleteModalOpen] = useState(false);
    const [currentPage, setCurrentPage] = React.useState(1);
    const [totalPages] = React.useState(1);
    const route = useRouter();
    const handleRowSelect = (id: string) => {
        setSelectedRows((prev) => ({ ...prev, [id]: !prev[id] }));
    };

    const handleDelete = () => {
        console.log("first");
    };

    const columns = [
        {
            id: "name",
            accessorKey: "name",
            header: () => (
                <div className="flex items-center gap-3">
                    <Checkbox>
                        <CheckMark className="hidden min-w-4 min-h-4 group-data-[checked]:block" />
                    </Checkbox>
                    <h3 className="font-bold text-xs  text-grey-scale-600">Nom de l’employé</h3>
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
            header: () => (
                <div className="text-start text-nowrap text-xs  text-grey-scale-600">Téléphone</div>
            ),
            cell: (props: CellContext<any, any>) => {
                const phone = props.getValue();
                return <div className="flex flex-col gap-2 items-start text-nowrap">{phone}</div>;
            },
        },
        {
            id: "action",
            header: () => <div className="text-start text-grey-scale-600">Action</div>,
            cell: (props: CellContext<any, any>) => {
                return (
                    <ActionComponent
                        detailFn={() =>
                            route.push("/responsable/responsable_details/" + props.row.original.id)
                        }
                        editFn={() =>
                            route.push("/responsable/update_responsable/" + props.row.original.id)
                        }
                        // deleteFn={() => setDeleteModalOpen(true)}
                    />
                );
            },
        },
    ];

    const handlePageChange = (newPage: number) => {
        if (newPage >= 1 && newPage <= totalPages) {
            setCurrentPage(newPage);
        }
    };

    const table = useReactTable({
        data: Ent?.Account.filter((item: any) => item.role === "RESPONSABLE") || [],
        columns,
        getCoreRowModel: getCoreRowModel(),
    });
    return (
        <>
            <DeleteWarningModal
                name="le responsable"
                handelDelete={handleDelete}
                isOpen={isDeleteModalOpen}
                setIsOpen={setDeleteModalOpen}
            />
            <div className="w-full overflow-x-auto">
                <table className="w-full">
                    <thead className="w-full bg-grey-scale-50">
                        {table?.getHeaderGroups()?.map((headerGroup) => (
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
                        {table?.getRowModel()?.rows.map((row) => (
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
            <div className="flex justify-between items-center mt-4">
                <button
                    disabled={currentPage === 1}
                    onClick={() => handlePageChange(currentPage - 1)}
                    className="px-4 py-2 bg-gray-200 rounded disabled:opacity-50"
                >
                    Précédent
                </button>
                <span className="text-gray-700">
                    Page {currentPage} sur {totalPages}
                </span>
                <button
                    disabled={currentPage === totalPages}
                    onClick={() => handlePageChange(currentPage + 1)}
                    className="px-4 py-2 bg-gray-200 rounded disabled:opacity-50"
                >
                    Suivant
                </button>
            </div>
        </>
    );
};

export default EntrepriseResponsable;
