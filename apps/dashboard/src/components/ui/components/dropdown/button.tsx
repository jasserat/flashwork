"use client";
import { OnClickOutside } from "@/utils/onClickOutside";
import cn from "classnames";
import { useRef, useState } from "react";

export interface IDropDownButton extends React.HTMLAttributes<HTMLDivElement> {
  items: (onClose: () => void) => React.ReactNode;
  containerActiveClassnames?: string;
  buttonContent: React.ReactNode;
  buttonClassnames?: string;
  buttonActiveClassnames?: string;
  ulClassnames?: string;
  ulActiveClassnames?: string;
}
/**
 * A dropdown button component.
 * 
 * @important `IMPORTANT NOTE !` To use onClose function the element should use stopPropagation on click
 * @param {(onClose: () => void) => React.ReactNode} items - The content of the dropdown.
 * @param {React.ReactNode} buttonContent - The content of the button.
 * @param {string} [buttonClassnames] - Additional classnames to pass to the button element.
 * @param {string} [ulClassnames] - Additional classnames to pass to the ul element.
 * @param {string} [containerActiveClassnames] - Additional classnames to pass to the container element when dropdown is active.
 * @param {string} [buttonActiveClassnames] - Additional classnames to pass to the button element when dropdown is active.
 * @param {string} [ulActiveClassnames] - Additional classnames to pass to the ul element when dropdown is active.
 * @returns {React.ReactElement} A styled dropdown button component.
 * @description this component accepts li elements with a tag inside as children
 * @example <DropDownButton
                className="dropdown-end"
                buttonClassnames={cn(
                  'flex items-center justify-center',
                  '!p-[10px] !rounded-full',
                  'relative',
                )}
                buttonContent={
                  <>
                    <span
                      className={cn(
                        'size-3 rounded-full absolute',
                        'top-0 right-0',
                        'bg-warning'
                      )}
                    />
                    <NotificationIcon
                      className={cn(
                        'size-6 stroke-grey-scale-900',
                        'stroke-[1.5] fill-none'
                      )}
                    />
                  </>
                }
                items={(close) => (
                  <li
                    onClick={(e) => {
                      e.stopPropagation();
                      close();
                    }}
                    role="button"
                  >
                    something
                  </li>
                )}
            />
 */
export const DropDownButton = ({
  items,
  containerActiveClassnames,
  buttonContent,
  buttonClassnames,
  buttonActiveClassnames,
  ulClassnames,
  ulActiveClassnames,
  ...props
}: IDropDownButton) => {
  const ref = useRef<HTMLDivElement | null>(null);
  const [isOpen, setOpen] = useState<boolean>(false);

  OnClickOutside(ref, () => setOpen(false));

  return (
    <div
      onClick={() => setOpen(true)}
      ref={ref}
      {...props}
      className={cn("dropdown", props.className, {
        "dropdown-open": isOpen,
        [containerActiveClassnames || ""]: isOpen,
      })}
    >
      <div
        role="button"
        className={cn(
          "py-4 px-5",
          "flex items-center gap-[10px]",
          "border border-grey-scale-200",
          "rounded-[10px]",
          "B-M",
          buttonClassnames,
          {
            [buttonActiveClassnames || ""]: isOpen,
          }
        )}
      >
        {buttonContent}
      </div>
      <ul
        className={cn(
          "dropdown-content menu",
          "bg-other-white",
          "bg-base-100 rounded-[10px]",
          "z-[1] shadow translate-y-[8px]",
          "min-w-52 p-2",
          "[&>li>a]:!text-grey-scale-900",
          "[&>li>a]:!rounded-[10px]",
          "[&>li>a:hover]:!bg-grey-scale-200",
          ulClassnames,
          {
            [ulActiveClassnames || ""]: isOpen,
          }
        )}
      >
        {items(() => setOpen(false))}
      </ul>
    </div>
  );
};
