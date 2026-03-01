import { CheckIcon } from "@/assets/icons/components/check";
import cn from "classnames";

interface ICheckBox extends React.InputHTMLAttributes<HTMLInputElement> {
  iconClassnames?: string;
  containerClassnames?: string;
}
/**
 * A customizable checkbox component.
 *
 * @param {ICheckBox} props - The props.
 * @prop {string} [iconClassnames] - Additional classnames to pass to the icon element.
 * @prop {string} [containerClassnames] - Additional classnames to pass to the container element.
 * @prop {React.InputHTMLAttributes<HTMLInputElement>} inputProps - The props to pass to the input element.
 * @returns {JSX.Element} A styled checkbox component.
 * @description the checkbox component is set by default to be a white square with a primary 500 border
 * and the icon is set to be a white checkmark when active
 * @example
 * <CheckBox
 *     iconClassnames="fill-other-white"
 *     containerClassnames="rounded-[6px]"
 *     name="my-checkbox"
 * />
 */

export const CheckBox = ({
  iconClassnames,
  containerClassnames,
  ...inputProps
}: ICheckBox) => {
  return (
    <div
      role="button"
      className={cn(
        "relative",
        "size-4 rounded-[6px]",
        "border border-primary-500",
        "flex items-center justify-center",
        "[&:has(input:checked)]:bg-primary-500",
        "[&:has(input:checked)]:!border-primary-500",
        "[&:has(input:checked)_svg]:stroke-other-white",
        containerClassnames
      )}
    >
      <CheckIcon
        className={cn(
          "stroke-[5] stroke-transparent",
          "size-2",
          iconClassnames
        )}
      />
      <input
        {...inputProps}
        type="checkbox"
        className={cn(
          "opacity-0",
          "absolute top-0 left-0",
          "w-full h-full",
          "z-10",
          "cursor-pointer",
          inputProps.className
        )}
      />
    </div>
  );
};
