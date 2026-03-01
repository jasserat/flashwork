import cn from "classnames";
import { UseFormRegisterReturn } from "react-hook-form";
interface ITextBoxArea {
    label?: string;
    container?: React.HTMLAttributes<HTMLDivElement>;
    input?: React.TextareaHTMLAttributes<HTMLTextAreaElement>;
    size?: "sm" | "md";
    register?: UseFormRegisterReturn<string>;
}

/**
 * A text box area component.
 *
 * @param {React.HTMLAttributes<HTMLDivElement>} [container] - Additional props to pass to the container element.
 * @param {React.TextareaHTMLAttributes<HTMLTextAreaElement>} [input] - Additional props to pass to the input element.
 * @param {string} [label] - The label to be displayed above the text box area.
 * @param {"sm" | "md"} [size="md"] - The size of the text box area, either "sm" (small) or "md" (medium).
 * @param {UseFormRegisterReturn<string>} [register] - The input to register to the form.
 * @returns {JSX.Element} A styled text box area component.
 * @description the text box area component is set by default to be "medium" sized
 * @example
 * <TextBoxArea
 *     label="Label"
 *     input={{ placeholder: "text box area" }}
 * />
 */
export const TextBoxArea = ({ container, input, label, register, size }: ITextBoxArea) => {
    return (
        <div
            {...container}
            className={cn(
                "flex flex-col",
                "[&:has(>textarea:disabled)>label]:text-grey-scale-400",
                container?.className
            )}
        >
            {label ? (
                <label className={cn("B-S text-grey-scale-900", "mb-1")}>{label}</label>
            ) : null}
            <textarea
                {...register}
                className={cn(
                    "py-4 px-5",
                    "rounded-[10px]",
                    "border border-grey-scale-900",
                    "B-L font-light text-grey-scale-900",
                    "outline-none",
                    "disabled:border-grey-scale-200 disabled:text-grey-scale-400",
                    "disabled:bg-white/0",
                    input?.className,
                    {
                        "py-[13px]": size === "sm",
                    }
                )}
                {...input}
                rows={input?.rows || 5}
            />
        </div>
    );
};
