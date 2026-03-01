'use client';
import { Button } from '@headlessui/react';
import classNames from 'classnames';
import { ReactNode } from 'react';

type TProps = {
  icon: ReactNode;
  fn: () => void;
  color?: 'red' | 'blue';
};
export default function ActionButton({ icon, fn, color = 'red' }: TProps) {
  return (
    <Button
      onClick={fn}
      className={classNames(
        'p-2',
        'rounded-lg',
        'mouse-over',
        'group',
        color === 'red' ? 'bg-error' : 'bg-info'
      )}
    >
      {icon}
    </Button>
  );
}
