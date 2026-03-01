import cn from 'classnames';

interface IPageButton extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  page: number | string;
}
export const PageButton = ({ page, ...buttonProps }: IPageButton) => {
  return (
    <button
      {...buttonProps}
      className={cn(
        'size-[32px]',
        'rounded-lg',
        'bg-transparent',
        'transition-all duration-300',
        'hover:bg-grey-scale-100',
        'disabled:bg-grey-scale-100',
        'disabled:pointer-events-none',
        'flex items-center justify-center',
        'B-S font-medium',
        buttonProps.className
      )}
    >
      <span>{page}</span>
    </button>
  );
};
