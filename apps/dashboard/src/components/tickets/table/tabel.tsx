"use client";

import DeleteWarningModal from "@/components/ui/DeleteWarningModal";
import { Checkbox } from "@headlessui/react";
import { axiosDeleteTicket } from "@repo/api";
import { TTicket } from "@repo/db";
import { useMutation } from "@tanstack/react-query";
import { CellContext, flexRender, getCoreRowModel, useReactTable } from "@tanstack/react-table";
import { useRouter } from "next/navigation";
import { useState } from "react";
import toast from "react-hot-toast";

import CheckMark from "@/assets/icons/CheckMark";
import ActionComponent from "../../action/ActionComponent";

type TProps = {
    data: TTicket[];
    setReload: any;
    reload: any;
};

const TicketTable = ({ data, setReload, reload }: TProps) => {
    const router = useRouter();
    const [selectedRows, setSelectedRows] = useState<Record<string, boolean>>({});
    const [selectedDelete, setSelectedDelete] = useState("");
    const [isDeleteModalOpen, setDeleteModalOpen] = useState(false);

    const handleRowSelect = (id: string) => {
        setSelectedRows((prev) => ({ ...prev, [id]: !prev[id] }));
    };

    const { mutate: deleteTicket } = useMutation({
        mutationKey: ["deleteTickets"],
        mutationFn: axiosDeleteTicket,
        onSettled: (data, error) => {
            if (error) {
                toast.error(error.message);
            } else if (data?.data.result) {
                //@ts-ignore
                toast.success(data?.data?.msg || "Ticket supprimé avec succès.");
            }
        },
    });

    const handleDelete = () => {
        deleteTicket(selectedDelete);
        setReload(!reload);
    };

    const columns = [
        {
            id: "title",
            accessorKey: "title",
            header: () => (
                <div className="flex items-center gap-3">
                    <Checkbox>
                        <CheckMark className="hidden min-w-4 min-h-4 group-data-[checked]:block" />
                    </Checkbox>
                    <h3 className="font-bold text-xs text-grey-scale-600">Titre</h3>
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
            cell: (props: CellContext<any, any>) => <div>{props.getValue()}</div>,
        },
        {
            id: "createdAt",
            accessorKey: "createdAt",
            header: () => <div className="text-xs text-grey-scale-600">Date de création</div>,
            cell: (props: CellContext<any, any>) => (
                <div>{new Date(props.getValue()).toLocaleDateString("fr-CA")}</div>
            ),
        },
        {
            id: "Entreprise",
            accessorKey: "Entreprise",
            header: () => <div className="text-xs text-grey-scale-600">Entreprise</div>,
            cell: (props: CellContext<any, any>) => (
                <div>{props.row.original.enterprise?.name || "N/A"}</div>
            ),
        },
        {
            id: "category",
            accessorKey: "category",
            header: () => <div className="text-xs text-grey-scale-600">Catégorie</div>,
            cell: (props: CellContext<any, any>) => (
                <div>{props.row.original?.category || "N/A"}</div>
            ),
        },
        {
            id: "ticketUrl",
            header: () => <div className="text-xs text-grey-scale-600">Pièce jointe</div>,
            cell: (props: CellContext<any, any>) => {
                const url = props.row.original?.ticketUrl;
                return url ? (
                    <a
                        href={url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-primary-500 underline text-sm"
                    >
                        Voir le fichier
                    </a>
                ) : (
                    <span className="text-grey-scale-400 text-sm">Aucun</span>
                );
            },
        },
        {
            id: "action",
            header: () => <div className="text-grey-scale-600">Action</div>,
            cell: (props: CellContext<any, any>) => (
                <ActionComponent
                    detailFn={() => router.push(`/tickets/details/${props.row.original.id}`)}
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
            <DeleteWarningModal
                name={`le ticket`}
                handelDelete={handleDelete}
                isOpen={isDeleteModalOpen}
                setIsOpen={setDeleteModalOpen}
            />

            <div className="overflow-x-auto">
                <table className="w-full">
                    <thead className="bg-grey-scale-50">
                        {table?.getHeaderGroups().map((group) => (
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
                        {table?.getRowModel().rows.map((row) => (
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

export default TicketTable;
