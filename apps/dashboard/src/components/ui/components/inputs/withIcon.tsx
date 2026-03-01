import cn from "classnames";
import { UseFormRegisterReturn } from "react-hook-form";

interface ITextBoxWithIcon {
    container?: React.HTMLAttributes<HTMLDivElement>;
    input?: React.InputHTMLAttributes<HTMLInputElement>;
    size?: "sm" | "md";
    register?: UseFormRegisterReturn<string>;
    icon?: React.ReactNode;
}
/**
 * A text box component with an icon.
 *
 * @param {React.HTMLAttributes<HTMLDivElement>} [container] - Additional props to pass to the container element.
 * @param {React.InputHTMLAttributes<HTMLInputElement>} [input] - Additional props to pass to the input element.
 * @param {"sm" | "md"} [size="md"] - The size of the text box, either "sm" (small) or "md" (medium).
 * @param {UseFormRegisterReturn<string>} [register] - The input to register to the form.
 * @param {React.ReactNode} [icon] - The icon to display to the left of the text box.
 * @returns {JSX.Element} A styled text box component with an icon.
 * @description the text box component is set by default to be "medium" sized
 * @example
 * <TextBoxWithIcon
 *     input={{ placeholder: "text box" }}
 *     icon={<UserIcon className={cn("fill-grey-scale-900 size-5")} />}
 * />
 */
export const TextBoxWithIcon = ({
    container,
    input,
    register,
    size = "md",
    icon,
}: ITextBoxWithIcon) => {
    return (
        <div
            {...container}
            className={cn(
                "flex items-center gap-[10px]",
                "border border-grey-scale-900",
                "[&:has(>input:disabled)>svg]:fill-grey-scale-400",
                "[&:has(>input:disabled)]:border-grey-scale-200",
                "py-4 px-5",
                "rounded-[10px]",
                container?.className,
                {
                    "py-[13px]": size === "sm",
                }
            )}
        >
            {icon ? icon : null}
            <input
                {...register}
                type="text"
                className={cn(
                    "flex-1",
                    "p-0",
                    "B-L font-light text-grey-scale-900",
                    "outline-none",
                    "disabled:bg-white/0 disabled:text-grey-scale-400",
                    input?.className
                )}
                {...input}
            />
        </div>
    );
};
