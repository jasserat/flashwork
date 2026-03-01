import { SearchIcon } from "@/assets/icons/components/search";
import cn from "classnames";
import { forwardRef } from "react";

interface ISearchTextBox {
    container?: React.HTMLAttributes<HTMLDivElement>;
    input?: React.InputHTMLAttributes<HTMLInputElement>;
    searchIcon?: React.ReactNode;
    placeholder?: string;
    onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
}
/**
 * A text box area component.
 *
 * @param {React.HTMLAttributes<HTMLDivElement>} [container] - Additional props to pass to the container element.
 * @param {React.InputHTMLAttributes<HTMLInputElement>} [input] - Additional props to pass to the input element.
 * @returns {JSX.Element} A styled text box area component.
 * @example
 * <SearchTextBox
 *      ref={ref}
 *      input={{ placeholder: "text box" }}
 *  />
 */
export const SearchTextBox = forwardRef(
    (
        { container, input, searchIcon, placeholder, onChange }: ISearchTextBox,
        ref: React.LegacyRef<HTMLInputElement> | undefined
    ) => {
        return (
            <div
                {...container}
                className={cn(
                    "py-4 px-5",
                    "flex items-center gap-[10px]",
                    "border border-grey-scale-300 rounded-[10px]",
                    container?.className
                )}
            >
                <input
                    {...input}
                    type="text"
                    className={cn(
                        "border-none p-0 flex-1",
                        "disabled:bg-white/0",
                        "outline-none",
                        "B-M font-normal",
                        "text-grey-scale-900",
                        "bg-transparent",
                        input?.className
                    )}
                    placeholder={placeholder}
                    ref={ref}
                    onChange={onChange} // ✅ Hook this up
                />
                {searchIcon || (
                    <SearchIcon
                        className={cn("size-5 fill-none", "stroke-[1.5] stroke-grey-scale-900")}
                    />
                )}
            </div>
        );
    }
);
