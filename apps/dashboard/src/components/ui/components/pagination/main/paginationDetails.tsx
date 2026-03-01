import { ArrowIcon } from "@/assets/icons/components/arrow";
import cn from "classnames";
import { DropDownButton } from "../../dropdown/button";
import { IPaginationDetails } from "./interfaces";

export const PaginationDetails = ({
    onChangeItemsPerPage,
    buttonText,
    itemsPerPageLiClassNames,
    itemsPerPageList,
    itemsPerPageSelected,
    totalItems,
    from,
    to,
    text,
}: IPaginationDetails) => {
    return (
        <div className={cn("flex items-center gap-4 lg:mt-0 mt-5")}>
            <span className={cn("B-S font-medium text-grey-scale-500")}>
                {text
                    ? text(totalItems, itemsPerPageSelected, from, to)
                    : `Voir ${from} sur ${to} de ${totalItems} entrées`}
            </span>
            <DropDownButton
                containerActiveClassnames={cn("dropdown-top")}
                ulClassnames={cn("!min-w-full")}
                ulActiveClassnames={cn("translate-y-[-5px]")}
                buttonClassnames={cn(
                    "!px-[10px] !py-2",
                    "!gap-[10px]",
                    "B-S font-medium text-grey-scale-900"
                )}
                buttonContent={
                    <>
                        <span>
                            {buttonText
                                ? buttonText(itemsPerPageSelected)
                                : `Voir ${itemsPerPageSelected}`}
                        </span>
                        <ArrowIcon className={cn("size-4 fill-grey-scale-900", "rotate-180")} />
                    </>
                }
                items={(close) =>
                    itemsPerPageList.map((item, index) => (
                        <li
                            key={`list-items-per-page-${index}`}
                            onClick={(e) => {
                                e.stopPropagation();
                                onChangeItemsPerPage(item);
                                close();
                            }}
                            aria-disabled={item === itemsPerPageSelected}
                            role="button"
                            className={cn(
                                "B-S font-medium text-grey-scale-900",
                                "text-center py-2 px-[10px]",
                                "rounded-lg",
                                "hover:bg-grey-scale-50",
                                '[&[aria-disabled="true"]]:pointer-events-none [&[aria-disabled="true"]]:bg-grey-scale-50',
                                itemsPerPageLiClassNames
                            )}
                        >
                            {item}
                        </li>
                    ))
                }
            />
        </div>
    );
};
