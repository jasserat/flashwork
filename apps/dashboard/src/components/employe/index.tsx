"use client";
import React, { useState } from "react";
import { SearchTextBox } from "../ui/components/inputs/search";
import TableComponent from "./table/tabel";

type TSortby = "recent" | "oldest";

interface HistoryProps {
    setSelectedInvoiceIds: React.Dispatch<React.SetStateAction<string[]>>;
}

const Index: React.FC<HistoryProps> = ({ setSelectedInvoiceIds }) => {
    const [sortOrder, setSortOrder] = useState<TSortby>("oldest");
    const [searchQuery, setSearchQuery] = useState("");

    const handleSortChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
        setSortOrder(event.target.value as TSortby);
    };

    return (
        <div className="bg-white p-6 rounded-2xl flex flex-col gap-6 overflow-auto">
            <div className="w-full flex flex-col md:flex-row items-start md:items-center md:justify-between gap-4">
                <SearchTextBox
                    input={{
                        placeholder: "Rechercher une garantie",
                        value: searchQuery,
                        onChange: (e) => setSearchQuery(e.target.value),
                    }}
                />

                <select
                    className="h-auto py-4 px-5 w-full lg:max-w-xs border border-grey-scale-300 rounded-[10px] bg-white focus:outline-none"
                    value={sortOrder}
                    onChange={handleSortChange}
                >
                    <option value="oldest">Le plus ancien</option>
                    <option value="recent">Le plus récent</option>
                </select>
            </div>
            <TableComponent
                onChange={() => console.log("first")}
                data={[]}
                setreupload={undefined}
                reupload={false}
            />
        </div>
    );
};

export default Index;
