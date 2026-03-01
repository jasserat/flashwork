import { Field, Label } from "@headlessui/react";
import classNames from "classnames";
import { RegisterOptions } from "react-hook-form";

type TProps = {
    name?: string;
    title?: string;
    placeholder?: string;
    register?: any;
    registerOptions?: RegisterOptions;
    errorMessage?: string;
    type?: string;
    defaultValue?: any;
    editable?: boolean;
    [x: string]: any;
};
export default function SimpleInput({
    name,
    placeholder,
    title,
    register,
    registerOptions,
    errorMessage,
    type = "text",
    defaultValue = "",
    editable = true,
    ...rest
}: TProps) {
    return (
        <Field className="field flex flex-col space-y-1 w-full relative">
            <Label htmlFor={name} className="text-sm font-medium text-black">
                {title}
            </Label>
            <input
                id={name}
                name={name}
                type={type}
                placeholder={placeholder}
                defaultValue={defaultValue}
                readOnly={!editable}
                {...(register && name ? register(name, registerOptions) : {})}
                {...rest}
                className={classNames(
                    "mt-3 block w-full rounded-[10px] border bg-white/5 px-5 py-3 text-sm text-grey-scale-900",
                    "focus:outline-none data-[focus]:outline-2 data-[focus]:-outline-offset-2 data-[focus]:outline-white/25",
                    errorMessage && "border-red-500",
                    !editable && "bg-gray-100 cursor-not-allowed"
                )}
            />
            {errorMessage && <p className="text-red-600 text-xs mt-1">{errorMessage}</p>}
        </Field>
    );
}
