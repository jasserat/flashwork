export function generatePaginationButtons(
    totalPages: number,
    currentPage: number,
    maxButtons: number
): (number | string)[] {
    const pages: (number | string)[] = [];

    if (totalPages <= maxButtons) {
        for (let i = 1; i <= totalPages; i++) {
            pages.push(i);
        }
        return pages;
    }

    const half = Math.floor(maxButtons / 2);
    let start = Math.max(currentPage - half, 1);
    let end = Math.min(currentPage + half, totalPages);

    if (start <= 2) {
        start = 1;
        end = maxButtons;
    } else if (end >= totalPages - 1) {
        start = totalPages - maxButtons + 1;
        end = totalPages;
    }

    // Always show first page
    if (start > 1) {
        pages.push(1);
        if (start > 2) pages.push("...");
    }

    // Main range
    for (let i = start; i <= end; i++) {
        pages.push(i);
    }

    // Always show last page
    if (end < totalPages) {
        if (end < totalPages - 1) pages.push("...");
        pages.push(totalPages);
    }

    return pages;
}
