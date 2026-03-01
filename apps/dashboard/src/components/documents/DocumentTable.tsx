"use client";
import CheckMark from "@/assets/icons/CheckMark";
import { Checkbox } from "@headlessui/react";
import { TDocument } from "@repo/db";
import { CellContext, flexRender, getCoreRowModel, useReactTable } from "@tanstack/react-table";
import { useRouter } from "next/navigation";
import React from "react";
import ActionComponent from "../action/ActionComponent";
import DeleteWarningModal from "../ui/DeleteWarningModal";

const TableComponent = ({ data }: { data: TDocument[] }) => {
    const [selectedRows, setSelectedRows] = React.useState<Record<string, boolean>>({});
    const [isDeleteModalOpen, setDeleteModalOpen] = React.useState(false);
    const route = useRouter();

    const handleRowSelect = (id: string) => {
        setSelectedRows((prev) => ({ ...prev, [id]: !prev[id] }));
    };

    const openDeleteModal = () => setDeleteModalOpen(true);

    const columns = [
        {
            id: "name",
            accessorKey: "name",
            header: () => (
                <div className="flex items-center gap-3">
                    <Checkbox>
                        <CheckMark className="hidden min-w-4 min-h-4 group-data-[checked]:block" />
                    </Checkbox>
                    <h3 className="font-bold text-xs text-grey-scale-600">Nom du document</h3>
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
                    <span>{props.getValue()}</span>
                </div>
            ),
        },
        {
            id: "type",
            accessorKey: "type",
            header: () => <div className="text-xs text-grey-scale-600">Type</div>,
            cell: (props: CellContext<any, any>) => <span>{props.getValue()}</span>,
        },
        {
            id: "signNeeded",
            accessorKey: "signNeeded",
            header: () => <div className="text-xs text-grey-scale-600">Demande de signature</div>,
            cell: (props: CellContext<any, any>) => {
                const signed = props.getValue() ? "oui" : "non";
                return (
                    <span
                        className={`rounded-lg py-2 px-4 ${
                            signed === "oui"
                                ? "bg-primary-100 text-primary-500"
                                : "bg-[#F7555514] text-other-red"
                        }`}
                    >
                        {signed}
                    </span>
                );
            },
        },
        {
            id: "createdAt",
            accessorKey: "createdAt",
            header: () => <div className="text-xs text-grey-scale-600">Date d’ajout</div>,
            cell: (props: CellContext<any, any>) => {
                const date = props.getValue();
                return date ? <p>{new Date(date).toLocaleDateString()}</p> : <p>N/A</p>;
            },
        },
        {
            id: "responsable",
            accessorKey: "Account.name",
            header: () => <div className="text-xs text-grey-scale-600">Responsable</div>,
            cell: (props: CellContext<any, any>) => {
                return (
                    <span className="text-center">
                        {props.row.original?.enterprise?.responsable?.Account[0]?.name ?? "—"}
                    </span>
                );
            },
        },
        {
            id: "action",
            header: () => <div className="text-start text-grey-scale-600">Action</div>,
            cell: (props: CellContext<any, any>) => {
                return (
                    <ActionComponent
                        deleteFn={openDeleteModal}
                        signFn={props.getValue() ? () => route.push("/document/sign") : undefined}
                        detailFn={
                            props.row.original.url
                                ? () => window.open(props.row.original.url, "_blank")
                                : undefined
                        }
                    />
                );
            },
        },
    ];

    const table = useReactTable({
        data,
        columns,
        getCoreRowModel: getCoreRowModel(),
    });

    return (
        <>
            <DeleteWarningModal
                name={`le document`}
                handelDelete={() => {}}
                isOpen={isDeleteModalOpen}
                setIsOpen={setDeleteModalOpen}
            />
            <div className="overflow-x-auto cursor-default">
                <table className="w-full">
                    <thead className="w-full bg-grey-scale-50">
                        {table.getHeaderGroups().map((headerGroup) => (
                            <tr key={headerGroup.id}>
                                {headerGroup.headers.map((header) => (
                                    <th
                                        key={header.id}
                                        className="py-3 px-3 text-left whitespace-nowrap min-w-[120px]"
                                    >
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
