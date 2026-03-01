import cn from 'classnames';

interface IMainButton extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  size?: 'sm' | 'md' | 'lg';
  color?: 'dark' | 'white';
}
/**
 * A customizable button component.
 *
 * @param {React.ReactNode} children - The content to be displayed inside the button.
 * @param {"sm" | "md"} [size="md"] - The size of the button, either "sm" (small) or "md" (medium).
 * @param {"dark" | "white"} [color="dark"] - The color theme of the button, either "dark" or "white".
 * @param {React.ButtonHTMLAttributes<HTMLButtonElement>} props - Additional props to pass to the button element.
 * @returns {JSX.Element} A styled button component.
 * @description the button component is set by default to be "dark" and "medium" sized
 * @example <MainButton>
                <PlusIcon className={cn("fill-white size-5")} />
                <span>Label Name</span>
                <PlusIcon className={cn("fill-white size-5")} />
            </MainButton>
 */
export const MainButton = ({
  children,
  size = 'md',
  color = 'dark',
  ...props
}: IMainButton) => {
  return (
    <button
      {...props}
      className={cn(
        'px-6',
        'flex items-center gap-2',
        'font-bold',
        'rounded-[10px]',
        'disabled:bg-grey-scale-200 disabled:text-grey-scale-500 disabled:border-none',
        '[&:disabled>svg]:fill-grey-scale-500',
        size === 'lg' &&
          'w-full py-5 rounded-[10px] flex items-center justify-center mouse-over',
        'hover:shadow-md transition-all duration-300',
        props.className,
        {
          'py-[17px]': size === 'md',
          'py-2': size === 'sm',
          'B-L': size === 'md',
          'B-S': size === 'sm',
          'text-white bg-grey-scale-900': color === 'dark',
          'text-grey-scale-900 bg-white border border-grey-scale-900':
            color === 'white',
        }
      )}
    >
      {children}
    </button>
  );
};
