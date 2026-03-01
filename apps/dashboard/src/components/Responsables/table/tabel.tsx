import CheckMark from "@/assets/icons/CheckMark";
import AddsevenshiftModalUserIdAdmin from "@/components/ui/AddsevenshiftModalUserIdAdmin";
import { Checkbox } from "@headlessui/react";
import { axiosDeleteUser } from "@repo/api";
import { useMutation } from "@tanstack/react-query";
import { CellContext, flexRender, getCoreRowModel, useReactTable } from "@tanstack/react-table";
import { useRouter } from "next/navigation";
import { useState } from "react";
import toast from "react-hot-toast";
import ActionComponent from "../../action/ActionComponent";
import DeleteWarningModal from "../../ui/DeleteWarningModal";

type TProps = {
    data: any[];
    isLoading?: boolean;
    reupload: any;
    setreupload: any;
};

const TableComponent = ({ data, isLoading, reupload, setreupload }: TProps) => {
    const [selectedRows, setSelectedRows] = useState<Record<string, boolean>>({});
    const [isDeleteModalOpen, setDeleteModalOpen] = useState(false);
    const [idsevenshifts, setidsevenshifts] = useState("");
    const [sevenshifts, setSevenshift] = useState(false);
    const [idResp, setIdresp] = useState("");
    const [deletefocus, setdeletefocus] = useState("");

    const route = useRouter();

    const columns = [
        {
            id: "name",
            accessorKey: "name",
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
                    <Checkbox
                        checked={!!selectedRows[props.row.original.id]}
                        onChange={() => {
                            const id = props.row.original.id;
                            setSelectedRows((prev) => ({ ...prev, [id]: !prev[id] }));
                        }}
                        className="group min-w-6 min-h-6 rounded-lg bg-grey-scale-50 p-1 ring-1 ring-primary-500 ring-inset data-[checked]:bg-primary-500"
                    >
                        <CheckMark className="hidden min-w-4 min-h-4 group-data-[checked]:block" />
                    </Checkbox>
                    <span>{props.getValue()}</span>
                </div>
            ),
        },
        {
            id: "phone",
            accessorKey: "phone",
            header: () => <div className="text-xs text-grey-scale-600">Téléphone</div>,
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
            accessorKey: "enterprise.name",
            header: () => <div className="text-xs text-grey-scale-600">Entreprise</div>,
            cell: (props: CellContext<any, any>) => <p>{props.getValue() || "N/A"}</p>,
        },

        {
            id: "action",
            header: () => <div className="text-grey-scale-600">Action</div>,
            cell: (props: CellContext<any, any>) => {
                const id = props.row.original.id;

                return (
                    <ActionComponent
                        detailFn={() => route.push(`/responsable/responsable_details/${id}`)}
                        editFn={() => route.push(`/responsable/update_responsable/${id}`)}
                        deleteFn={() => {
                            openDeleteModal(id);
                        }}
                        signFn={() => route.push("/responsable/horaire/" + id)}
                        sevenShiftsFn={() => {
                            setidsevenshifts(props.row.original.sevenshiftUserId);
                            setIdresp(props.row.original.id);
                            setSevenshift(true);
                        }}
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
    const { mutate: deleteemp } = useMutation({
        mutationFn: axiosDeleteUser,
        onSuccess: (data: any) => {
            toast.success(data.data.msg);
            setreupload(!reupload);
        },
        onError: (error: any) => {
            toast.error(error?.message);
        },
    });

    const handleDelete = () => {
        console.log("delete clicked");
        deleteemp(deletefocus);
    };
    const openDeleteModal = (id: string) => {
        setDeleteModalOpen(true);
        setdeletefocus(id);
    };
    return (
        <>
            <AddsevenshiftModalUserIdAdmin
                setIsOpen={setSevenshift}
                isOpen={sevenshifts}
                enterpriseId={idsevenshifts}
                sevenshiftUserIdUsed={idsevenshifts}
                userId={idResp}
            />
            <DeleteWarningModal
                name="le responsable"
                handelDelete={handleDelete}
                isOpen={isDeleteModalOpen}
                setIsOpen={setDeleteModalOpen}
            />
            <div className="overflow-x-auto">
                <table className="w-full">
                    <thead className="bg-grey-scale-50">
                        {table.getHeaderGroups().map((group) => (
                            <tr key={group.id}>
                                {group.headers.map((header) => (
                                    <th key={header.id} className="px-3 py-2 text-left">
                                        {flexRender(
                                            header.column.columnDef.header,
                                            header.getContext()
                                        )}
                                    </th>
                                ))}
                            </tr>
                        ))}
                    </thead>
                    <tbody>
                        {isLoading ? (
                            <tr>
                                <td colSpan={columns.length} className="text-center p-4">
                                    Chargement...
                                </td>
                            </tr>
                        ) : (
                            table.getRowModel().rows.map((row) => (
                                <tr key={row.id} className="hover:bg-grey-scale-25">
                                    {row.getVisibleCells().map((cell) => (
                                        <td key={cell.id} className="py-2 px-3">
                                            {flexRender(
                                                cell.column.columnDef.cell,
                                                cell.getContext()
                                            )}
                                        </td>
                                    ))}
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>
        </>
    );
};

export default TableComponent;
