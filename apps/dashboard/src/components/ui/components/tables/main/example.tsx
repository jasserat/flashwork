import cn from 'classnames';
import Image from 'next/image';
import { MainTable } from '.';
import { IMainTable } from './interfaces';

const heading: IMainTable['heading'] = {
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
};

const body: IMainTable['body'] = {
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
    {
      id: 2,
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
                <span className={cn('B-M font-bold')}>Hildegard Mante</span>
                <span
                  className={cn('text-grey-scale-400', 'B-S font-semibold')}
                >
                  Hildegard.Mante@gmail.com
                </span>
              </div>
            </div>
          ),
        },
        {
          content: <>Tough Engineer</>,
        },
        {
          content: <>Keebler LLC</>,
        },
        {
          content: <>Sydney</>,
        },
      ],
    },
  ],
};

export const MainTableExample = () => {
  return (
    <MainTable
      has_checkbox
      body={body}
      heading={heading}
      selected={(allIds) => {
        console.log('[all ids] =>', allIds);
      }}
    />
  );
};
