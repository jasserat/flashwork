"use client";
import TableComponent from "@/components/documents/DocumentTable";
import { PaginationMain } from "@/components/ui/components/pagination/main";
import { TitleWithLinks } from "@/components/ui/components/titles/withLinks";
import FilterBar from "@/components/ui/filters/FilterBar";
import { useAuthStore } from "@/zustand/auth";
import { axiosGetMyDocuments } from "@repo/api";
import { TDocument } from "@repo/db";
import { useMutation } from "@tanstack/react-query";
import classNames from "classnames";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";

const page = () => {
    const [page, setPage] = useState(1);
    const [perPage, setPerPage] = useState(5);
    const route = useRouter();
    const [AllDocs, setAllDocs] = useState<TDocument[]>();
    const { session } = useAuthStore();
    const { mutate: fetchDoc, isPending: pendingFetchDoc } = useMutation({
        mutationFn: axiosGetMyDocuments,
        onSuccess: (data: any) => {
            setAllDocs(data.data.result || []);
        },
        onError: (error: any) => {
            toast.error(error?.message || "Erreur lors du chargement des responsables");
        },
    });
    useEffect(() => {
        fetchDoc();
    }, []);
    return (
        <div className={classNames("p-8 h-full", "bg-grey-scale-50")}>
            <div className="bg-white py-10 px-8 rounded-[16px]">
                <TitleWithLinks
                    containerClassName={classNames("mb-10")}
                    links={[
                        {
                            href: "#",
                            label: "SDC",
                        },
                        {
                            href: "#",
                            label: "Documents",
                        },
                    ]}
                    title="Documents"
                />

                <FilterBar filter={false} />
                <TableComponent data={AllDocs || []} />

                {/* <SignaturePad /> */}

                <PaginationMain
                    paginationSection={{
                        displayedButtons: 6,
                        page: page,
                        pages: 20,
                        setPage: setPage,
                    }}
                    paginationDetails={{
                        from: 1,
                        to: 8,
                        itemsPerPageList: [5, 10, 15, 20],
                        itemsPerPageSelected: perPage,
                        totalItems: 50,
                        onChangeItemsPerPage: setPerPage,
                    }}
                />
            </div>
        </div>
    );
};
export default page;
