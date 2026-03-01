import cn from "classnames";
import { UseFormRegisterReturn } from "react-hook-form";
interface ITextBox {
    label?: string;
    container?: React.HTMLAttributes<HTMLDivElement>;
    input?: React.InputHTMLAttributes<HTMLInputElement>;
    size?: "sm" | "md";
    register?: UseFormRegisterReturn<string>;
}
/**
 * A customizable text box component.
 *
 * @param {React.HTMLAttributes<HTMLDivElement>} [container] - Additional props to pass to the container element.
 * @param {React.InputHTMLAttributes<HTMLInputElement>} [input] - Additional props to pass to the input element.
 * @param {string} [label] - The label to be displayed above the text box.
 * @param {"sm" | "md"} [size="md"] - The size of the text box, either "sm" (small) or "md" (medium).
 * @param {UseFormRegisterReturn<string>} [register] - The input to register to the form.
 * @returns {JSX.Element} A styled text box component.
 * @description the text box component is set by default to be "medium" sized
 * @example
 * <TextBox
 *     label="Label"
 *     input={{ placeholder: "text box" }}
 * />
 */
export const TextBox = ({ container, input, label, size = "md", register }: ITextBox) => {
    return (
        <div
            {...container}
            className={cn(
                "flex flex-col",
                "[&:has(>input:disabled)>label]:text-grey-scale-400",
                container?.className
            )}
        >
            {label ? (
                <label className={cn("B-S text-grey-scale-900", "mb-1")}>{label}</label>
            ) : null}
            <input
                {...register}
                type="text"
                className={cn(
                    "py-4 px-5",
                    "rounded-[10px]",
                    "border border-grey-scale-900",
                    "B-L font-light text-grey-scale-900",
                    "outline-none",
                    "disabled:border-grey-scale-200 disabled:text-grey-scale-400",
                    input?.className,
                    {
                        "py-[13px]": size === "sm",
                    }
                )}
                {...input}
            />
        </div>
    );
};
