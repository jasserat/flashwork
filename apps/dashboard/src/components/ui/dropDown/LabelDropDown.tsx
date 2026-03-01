import ChevronArrow from "@/assets/icons/ChevronArrow";
import { Menu, MenuButton, MenuItem, MenuItems } from "@headlessui/react";
import { useEffect, useState } from "react";
import { UseFormSetValue } from "react-hook-form";

interface DropdownMenuOption {
    label: string;
    value: string;
}

interface DropdownMenuProps {
    name: string;
    buttonLabel: string;
    options: DropdownMenuOption[];
    setValue: UseFormSetValue<any>;
    icon?: boolean;
    label?: string;
    value?: string;
    error?: string;
    isEditable?: boolean;
}

const LabeledDropdownMenu: React.FC<DropdownMenuProps> = ({
    name,
    buttonLabel,
    options,
    setValue,
    icon = false,
    label,
    value,
    error,

    isEditable = true,
}) => {
    const [selectedLabel, setSelectedLabel] = useState<string>(buttonLabel);

    useEffect(() => {
        if (!value) {
            setSelectedLabel(buttonLabel);
            return;
        }

        const selectedOption = options.find((option) => option.value === value);
        if (selectedOption) {
            setSelectedLabel(selectedOption.label);
        }
    }, [value, buttonLabel]);

    const handleOptionSelect = (option: DropdownMenuOption) => {
        console.log(option);
        setSelectedLabel(option.label);
        setValue(name, option.value);
    };

    return (
        <div className="w-full flex flex-col space-y-1 relative group">
            {label && (
                <label className="text-sm font-medium text-gray-700 text-nowrap">{label}</label>
            )}
            <Menu>
                <MenuButton
                    className="px-5 py-3 rounded-lg text-start text-nowrap border font-semibold text-base"
                    disabled={!isEditable}
                >
                    {selectedLabel}
                </MenuButton>
                <MenuItems
                    className={`absolute mt-2 ${
                        label ? "top-20" : "top-14"
                    } border rounded-lg bg-white shadow-lg w-full z-10 max-h-60 overflow-y-auto`}
                >
                    {options.map((option) => (
                        <MenuItem key={option.value}>
                            {({ active }) => (
                                <button
                                    className={`block w-full text-left px-4 py-2 ${
                                        active ? "bg-blue-100" : ""
                                    }`}
                                    onClick={() => handleOptionSelect(option)}
                                    disabled={!isEditable}
                                >
                                    {option.label}
                                </button>
                            )}
                        </MenuItem>
                    ))}
                </MenuItems>
            </Menu>
            {error && <p className="text-red-600 text-xs mt-1">{error}</p>}
            {icon && (
                <ChevronArrow className="absolute top-9 right-4 rotate-90 group-hover:scale-125" />
            )}
        </div>
    );
};

export default LabeledDropdownMenu;
