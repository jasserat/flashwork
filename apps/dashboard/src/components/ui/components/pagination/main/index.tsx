import cn from "classnames";
import { IPaginationMain } from "./interfaces";
import { PaginationDetails } from "./paginationDetails";
import { PaginationSection } from "./paginationSection";
export * from "./example";
export * from "./interfaces";

/**
 * A component that wraps together PaginationSection and PaginationDetails
 * to show both the navigation buttons and the text about the number of
 * items displayed.
 *
 * @IMPORTANT `IMPORTANT NOTE !` displayedButtons must be greater or equal to 6
 * @param paginationDetails - the props for the PaginationDetails component
 * @param paginationSection - the props for the PaginationSection component
 * @returns a JSX element to render
 * @example
 * <PaginationMain
      paginationSection={{
        displayedButtons: 6,
        page: page,
        pages: 20,
        setPage: setPage,
      }}
      paginationDetails={{
        from: 1,
        to: 8,
        itemsPerPageList: [5, 10, 15, 20],
        itemsPerPageSelected: perPage,
        totalItems: 50,
        onChangeItemsPerPage: setPerPage,
      }}
    />
 */
export const PaginationMain = ({ paginationDetails, paginationSection }: IPaginationMain) => {
    return (
        <div
            className={cn(
                "w-full",
                "flex flex-col lg:flex-row  items-center justify-between mt-10"
            )}
        >
            <PaginationSection {...paginationSection} />

            <PaginationDetails {...paginationDetails} />
        </div>
    );
};
