'use client';
import cn from 'classnames';
import { useState } from 'react';
import { BodyTableRow } from './bodyTableRow';
import { HeadingTableRow } from './headingTableRow';
import { IMainTable } from './interfaces';

/**
 * A table component with a fixed header and scrollable body.
 * @param {Object} body - The table body data.
 * @param {Object} heading - The table heading data.
 * @param {boolean} has_checkbox - Whether the table has a checkbox on each row.
 * @param {(selectedId: (string | number)[]) => void} [selected] - The function to call when the user selects a row.
 * @returns {JSX.Element} A table component with a fixed header and scrollable body.
 * @example
      <MainTable
        has_checkbox
        body={{
          data: [
            {
              id: 1,
              cells: [
                {
                  content: (
                    <div className={cn('flex items-center gap-3')}>
                      <Image
                        src={
                          'https://images.pexels.com/photos/1704488/pexels-photo-1704488.jpeg?auto=compress&cs=tinysrgb&dpr=1&w=500'
                        }
                        alt="profile_picture"
                        height={255}
                        width={255}
                        className={cn('rounded-full size-[44px] min-w-[44px]')}
                      />
        
                      <div className={cn('flex flex-col gap-1')}>
                        <span className={cn('B-M font-bold')}>David Pigon</span>
                        <span
                          className={cn('text-grey-scale-400', 'B-S font-semibold')}
                        >
                          David@gmail.com
                        </span>
                      </div>
                    </div>
                  ),
                },
                {
                  content: <>Quality Control Specialist</>,
                },
                {
                  content: <>Littel, Schaden and Vandervort</>,
                },
                {
                  content: <>Canada</>,
                },
              ],
            },
          ],
        }}
                heading={{
          cells: [
            {
              name: 'Name',
              tdWidth: '30%',
            },
            {
              name: 'Job',
              tdWidth: '20%',
            },
            'company',
            'location',
          ],
        }}
        selected={(allIds) => {
          console.log('[all ids] =>', allIds);
        }}
      />
 */
export const MainTable = ({
  body,
  heading,
  has_checkbox,
  selected,
}: IMainTable) => {
  const [ids, setIds] = useState<(string | number)[]>([]);
  return (
    <div className={cn('overflow-x-auto')}>
      <table className={cn('table table-pin-rows table-pin-cols')}>
        <HeadingTableRow
          {...{ ...heading, has_checkbox }}
          onCheck={(isChecked) => {
            if (isChecked && selected) {
              const allIds = body.data.map((item) => item.id);
              selected(allIds);
              setIds(allIds);
            } else {
              if (selected) {
                selected([]);
                setIds([]);
              }
            }
          }}
          checked={ids.length === body.data.length}
        />
        <BodyTableRow
          {...{
            ...body,
            has_checkbox,
            ids,
            selected: (selectedId) => {
              if (selected) {
                selected(selectedId);
                setIds(selectedId);
              }
            },
          }}
        />
      </table>
    </div>
  );
};
