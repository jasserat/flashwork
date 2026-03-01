import { useEffect, useState } from "react";

type Option = {
    label: string;
    value: string;
};

type LabeledDropdownMenuProps = {
    name: string;
    label: string;
    buttonLabel: string;
    options: Option[];
    value: string;
    setValue: (val: string) => void;
};

const LabelDropDownNew = ({
    name,
    label,
    buttonLabel,
    options,
    value,
    setValue,
}: LabeledDropdownMenuProps) => {
    const [selectedLabel, setSelectedLabel] = useState(buttonLabel);

    useEffect(() => {
        const selected = options.find((opt) => opt.value === value);
        if (selected) {
            setSelectedLabel(selected.label);
        }
    }, [value, options]);

    return (
        <div className="flex flex-col w-full gap-2">
            <label htmlFor={name} className="text-sm font-medium text-gray-700">
                {label}
            </label>
            <select
                id={name}
                name={name}
                value={value}
                onChange={(e) => setValue(e.target.value)}
                className="px-4 py-2 border rounded-lg text-sm focus:outline-none"
            >
                {options.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                        {opt.label}
                    </option>
                ))}
            </select>
        </div>
    );
};

export default LabelDropDownNew;
