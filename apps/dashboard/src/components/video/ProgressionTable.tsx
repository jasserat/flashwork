import CheckMark from "@/assets/icons/CheckMark";
import { Checkbox } from "@headlessui/react";
import { CellContext, flexRender, getCoreRowModel, useReactTable } from "@tanstack/react-table";
import Image from "next/image";
import React from "react";
import image from "../../assets/images/profile_picture.jpg";

interface ProgressionTableProps {
    data: {
        id: string;
        tutorialId: string;
        tutorialTitle: string;
        progress: number;
        completed: boolean;
        updatedAt: string;
        user: {
            id: string;
            name: string;
        };
    }[];
}

const ProgressionTable: React.FC<ProgressionTableProps> = ({ data }) => {
    const [selectedRows, setSelectedRows] = React.useState<Record<string, boolean>>({});
    const handleRowSelect = (id: string) => {
        setSelectedRows((prev) => ({ ...prev, [id]: !prev[id] }));
    };

    const columns = [
        {
            id: "name",
            accessorKey: "user.name",
            header: () => (
                <div className="flex items-center gap-3">
                    <Checkbox>
                        <CheckMark className="hidden min-w-4 min-h-4 group-data-[checked]:block" />
                    </Checkbox>
                    <h3 className="font-bold text-xs text-grey-scale-600">Nom de l’employé</h3>
                </div>
            ),
            cell: (props: CellContext<any, any>) => (
                <div className="flex items-center gap-3">
                    <Image alt="" src={image} className="rounded-full w-6 h-6 object-cover" />
                    <div className="flex flex-col items-start gap-2">
                        <h3>{props.getValue()}</h3>
                    </div>
                </div>
            ),
        },
        {
            id: "tutorialTitle",
            accessorKey: "tutorialTitle",
            header: () => (
                <div className="text-start text-nowrap text-xs text-grey-scale-600">
                    Titre du tutoriel
                </div>
            ),
            cell: (props: CellContext<any, any>) => {
                const title = props.getValue();
                return <div className="flex flex-col gap-2 items-start">{title}</div>;
            },
        },
        {
            id: "progression",
            accessorKey: "progress",
            header: () => (
                <div className="text-start text-nowrap text-xs text-grey-scale-600">
                    Progression
                </div>
            ),
            cell: (props: CellContext<any, any>) => {
                const progress = props.getValue();
                return (
                    <div className="w-full bg-gray-200 rounded-full h-2.5">
                        <div
                            className={`${
                                progress <= 30
                                    ? "bg-error"
                                    : progress > 30 && progress < 65
                                      ? "bg-warning"
                                      : "bg-primary-500"
                            } h-2.5 rounded-full transition-all duration-500`}
                            style={{ width: `${progress}%` }}
                        ></div>
                    </div>
                );
            },
        },
        {
            id: "status",
            accessorKey: "completed",
            header: () => (
                <div className="text-start text-nowrap text-xs text-grey-scale-600">Statut</div>
            ),
            cell: (props: CellContext<any, any>) => {
                const completed = props.getValue();
                return <div>{completed ? "Complété" : "En cours"}</div>;
            },
        },
        {
            id: "updatedAt",
            accessorKey: "updatedAt",
            header: () => (
                <div className="text-start text-nowrap text-xs text-grey-scale-600">
                    Dernière mise à jour
                </div>
            ),
            cell: (props: CellContext<any, any>) => {
                const date = new Date(props.getValue());
                return <p>{date.toLocaleDateString("fr-FR")}</p>;
            },
        },
    ];

    const table = useReactTable({
        data,
        columns,
        getCoreRowModel: getCoreRowModel(),
    });

    return (
        <div className="overflow-x-auto w-full">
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
    );
};

export default ProgressionTable;
