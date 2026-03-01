import cn from 'classnames';
import { ArrowButton } from './arrowButton';
import { generatePaginationButtons } from './generatePagination';
import { IPaginationSection } from './interfaces';
import { PageButton } from './pageButton';

export const PaginationSection = ({
  displayedButtons,
  page,
  pages,
  setPage,
  leftButtonClassNames,
  rightButtonClassNames,
  buttonsClassNames,
}: IPaginationSection) => {
  return (
    <div className={cn('flex items-center gap-6')}>
      <ArrowButton
        direction="left"
        disabled={page === 1}
        onClick={() => setPage(page > 1 ? page - 1 : 1)}
        className={cn(leftButtonClassNames)}
      />

      <div className={cn('flex items-center')}>
        {generatePaginationButtons(pages, page, displayedButtons).map(
          (item, index) => {
            return (
              <PageButton
                key={`page-${index}`}
                page={item}
                disabled={item === page}
                onClick={() => typeof item === 'number' && setPage(item)}
                className={cn(buttonsClassNames, {
                  'pointer-events-none': item === '...',
                })}
              />
            );
          }
        )}
      </div>

      <ArrowButton
        direction="right"
        disabled={page === pages}
        onClick={() => setPage(page < pages ? page + 1 : page)}
        className={cn(rightButtonClassNames)}
      />
    </div>
  );
};
