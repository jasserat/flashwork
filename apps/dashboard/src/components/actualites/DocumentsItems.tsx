"use client";
import { axiosDeleteNews } from "@repo/api";
import { TNews } from "@repo/db";
import { useMutation } from "@tanstack/react-query";
import { useState } from "react";
import toast from "react-hot-toast";
import image from "../../assets/images/profile_picture.jpg";
import DeleteWarningModal from "../ui/DeleteWarningModal";
import DocumentTableItem from "./DocumentTableItem";

type Props = {
    newsList: TNews[];
    setstatus: any;
    status: boolean;
};

const DocumentsItems = ({ newsList, setstatus, status }: Props) => {
    const [isDeleteModalOpen, setDeleteModalOpen] = useState(false);
    const [itemToDelete, setItemToDelete] = useState<{
        id: string;
        name: string;
    } | null>(null);

    const openDeleteModal = (id: string, name: string) => {
        setItemToDelete({ id, name });
        setDeleteModalOpen(true);
    };
    const { mutate: deleteNews } = useMutation({
        mutationKey: ["getNewss"],
        mutationFn: axiosDeleteNews,
        onSettled: (data, error) => {
            if (error) {
                toast.error(error.message);
                setstatus(!status);
            } else if (data?.data.result) {
                setstatus(!status);
                //@ts-ignore
                toast.success(data?.data.msg);
            }
        },
    });

    const handleDelete = () => {
        console.log("Delete", itemToDelete?.id);
        deleteNews(itemToDelete?.id || "");
        setDeleteModalOpen(false);
        setstatus(!status);
    };

    return (
        <>
            <DeleteWarningModal
                name={itemToDelete?.name || ""}
                handelDelete={handleDelete}
                isOpen={isDeleteModalOpen}
                setIsOpen={setDeleteModalOpen}
            />
            <div className="w-full flex flex-col gap-6">
                {newsList.map((newsItem) => (
                    <DocumentTableItem
                        id={newsItem.id}
                        key={newsItem.id}
                        //@ts-ignore
                        enterprise={newsItem?.enterpriseNews?.enterprise?.name || ""}
                        deleteFn={() => openDeleteModal(newsItem.id, newsItem.title)}
                        detailFN={() => console.log("View:", newsItem.id)}
                        time={new Date(newsItem.createdAt).toLocaleDateString()}
                        title={newsItem.title}
                        name={newsItem?.Account?.name || ""} // replace with Account.name if available
                        type={newsItem.type}
                        published={newsItem.state === "PUBLISHED"}
                        src={image}
                        role={newsItem?.Account?.role}
                        newsItem={newsItem}
                    />
                ))}
            </div>
        </>
    );
};

export default DocumentsItems;
