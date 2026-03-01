import classNames from 'classnames';
import React from 'react';

type TProps = {
  title: string;
  style: 'red' | 'grey' | 'black';
} & React.ButtonHTMLAttributes<HTMLButtonElement>;
const SimpleBtn = ({ title, style = 'red', ...props }: TProps) => {
  return (
    <button
      {...props}
      className={classNames(
        'font-bold font-Nunito',
        'text-sm ',
        style === 'red' && 'bg-error text-white',
        style === 'grey' && 'bg-grey-scale-200 text-grey-scale-500',
        style === 'black' && 'bg-grey-scale-900 text-white',
        'w-[200px]',
        `rounded-[10px]`,
        'py-3',
        'mouse-over'
      )}
    >
      {title}
    </button>
  );
};

export default SimpleBtn;
