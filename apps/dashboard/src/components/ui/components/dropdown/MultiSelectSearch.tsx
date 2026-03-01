"use client";

import { useMemo, useState } from "react";
import { LoaderIcon } from "react-hot-toast";

type Option = {
    label: string;
    value: string;
};

interface MultiSelectSearchProps {
    label: string;
    options: Option[];
    selected: string[];
    onChange: (ids: string[]) => void;
    isLoading?: boolean;
    placeholder?: string;
}

const MultiSelectSearch = ({
    label,
    options,
    selected,
    onChange,
    isLoading,
    placeholder = "Rechercher...",
}: MultiSelectSearchProps) => {
    const [search, setSearch] = useState("");

    const filteredOptions = useMemo(() => {
        return options.filter((opt) => opt.label.toLowerCase().includes(search.toLowerCase()));
    }, [search, options]);

    const toggle = (id: string) => {
        onChange(selected.includes(id) ? selected.filter((s) => s !== id) : [...selected, id]);
    };

    const id = `multi-select-${label.toLowerCase().replace(/\s+/g, "-")}`;

    return (
        <div className="w-full">
            <label htmlFor={id} className="block text-sm font-medium mb-2">
                {label}
            </label>

            <input
                id={id}
                type="text"
                placeholder={placeholder}
                className="mb-2 p-2 w-full border rounded"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                disabled={isLoading}
            />

            <div className="border rounded p-2 max-h-[200px] overflow-y-auto bg-white relative">
                {isLoading ? (
                    <div className="flex justify-center items-center py-4 text-gray-500">
                        <LoaderIcon className="animate-spin mr-2 h-4 w-4" />
                        Chargement...
                    </div>
                ) : filteredOptions.length === 0 ? (
                    <div className="text-sm text-gray-500 py-2 text-center">Aucun résultat</div>
                ) : (
                    filteredOptions.map(({ label, value }) => (
                        <div key={value} className="flex items-center gap-2 py-1">
                            <input
                                type="checkbox"
                                checked={selected.includes(value)}
                                onChange={() => toggle(value)}
                                id={`checkbox-${value}`}
                            />
                            <label htmlFor={`checkbox-${value}`} className="text-sm">
                                {label}
                            </label>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
};

export default MultiSelectSearch;
