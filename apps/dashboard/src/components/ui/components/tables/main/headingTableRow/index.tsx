import cn from 'classnames';
import { IHeadingTableRow } from '../interfaces';
import { HeadingTableData } from './headingTableData';

export const HeadingTableRow = ({
  cells,
  has_checkbox,
  table_row_classnames,
  onCheck,
  checked,
}: IHeadingTableRow) => {
  return (
    <thead>
      <tr
        className={cn(
          'border-0',
          '[&>td]:bg-grey-scale-50',
          '[&>td]:B-S [&>td]:font-bold [&>td]:text-grey-scale-600',
          '[&>td]:px-4 [&>td]:py-5',
          '[&>td:first-child]:rounded-l-[10px]',
          table_row_classnames
        )}
      >
        {has_checkbox && (
          <HeadingTableData
            name={typeof cells[0] === 'string' ? cells[0] : cells[0].name}
            onChangeCheckBox={(e) => {
              if (onCheck) onCheck(e.target.checked);
            }}
            checked={checked}
            tdWidth={
              typeof cells[0] === 'string' ? undefined : cells[0].tdWidth
            }
            className={
              typeof cells[0] === 'string' ? undefined : cells[0].tdClassNames
            }
          />
        )}
        {cells.map((item, index) => {
          if (has_checkbox) {
            if (index > 0) {
              return (
                <HeadingTableData
                  name={typeof item === 'string' ? item : item.name}
                  key={`heading-table-data-${index}`}
                  tdWidth={typeof item === 'string' ? undefined : item.tdWidth}
                  className={
                    typeof cells[0] === 'string'
                      ? undefined
                      : cells[0].tdClassNames
                  }
                />
              );
            } else return null;
          } else {
            return (
              <HeadingTableData
                name={typeof item === 'string' ? item : item.name}
                key={`heading-table-data-${index}`}
                tdWidth={typeof item === 'string' ? undefined : item.tdWidth}
                className={
                  typeof cells[0] === 'string'
                    ? undefined
                    : cells[0].tdClassNames
                }
              />
            );
          }
        })}
      </tr>
    </thead>
  );
};
