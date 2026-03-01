import { ArrowIcon } from "@/assets/icons/components/arrow";
import cn from "classnames";

interface IArrowButton extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  direction: "left" | "right";
}
export const ArrowButton = ({ direction, ...buttonProps }: IArrowButton) => {
  return (
    <button
      {...buttonProps}
      className={cn(
        "size-[32px] rounded-lg",
        "border border-grey-scale-200",
        "flex items-center justify-center",
        "[&:disabled>svg]:fill-grey-scale-500",
        "disabled:pointer-events-none",
        "hover:shadow-lg transition-all duration-300",
        buttonProps.className
      )}
    >
      <ArrowIcon
        className={cn("fill-grey-scale-900 size-4", {
          "rotate-90": direction === "left",
          "-rotate-90": direction === "right",
        })}
      />
    </button>
  );
};
