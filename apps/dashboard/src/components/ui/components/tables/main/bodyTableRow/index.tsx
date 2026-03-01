import cn from 'classnames';
import { IBodyTableRow } from '../interfaces';
import { BodyTableData } from './bodyTableData';

export const BodyTableRow = ({
  has_checkbox,
  table_row_classnames,
  ids = [],
  selected,
  data,
}: IBodyTableRow) => {
  return (
    <tbody
      className={cn(
        '[&>tr>td]:px-4 [&>tr>td]:py-[16.5px]',
        '[&>tr>td]:border-b-[1px] [&>tr>td]:border-[#F1F2F4]'
      )}
    >
      {data.map((item) => {
        return (
          <tr className={cn(table_row_classnames)} key={item.id}>
            {item.cells.map((cell, index) => {
              if (has_checkbox) {
                if (index === 0)
                  return (
                    <BodyTableData
                      key={`body-table-data-${item.id}-${index}`}
                      tdContent={cell.content}
                      className={cell.tdClassNames}
                      onChangeCheckBox={(e) => {
                        if (selected)
                          if (e.target.checked) {
                            selected([...ids, item.id]);
                          } else {
                            selected(ids.filter((id) => id !== item.id));
                          }
                      }}
                      checked={ids.includes(item.id)}
                    />
                  );
              }

              if (has_checkbox) {
                if (index > 0) {
                  return (
                    <BodyTableData
                      key={`body-table-data-${item.id}-${index}`}
                      tdContent={cell.content}
                      className={cell.tdClassNames}
                    />
                  );
                } else return null;
              } else
                return (
                  <BodyTableData
                    key={`body-table-data-${item.id}-${index}`}
                    tdContent={cell.content}
                    className={cell.tdClassNames}
                  />
                );
            })}
          </tr>
        );
      })}
    </tbody>
  );
};
