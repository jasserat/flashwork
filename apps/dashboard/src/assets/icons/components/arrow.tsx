/**
 * An arrow icon component.
 *
 * @param {React.SVGAttributes<SVGSVGElement>} props - The props to pass to the SVG element.
 * @returns {React.ReactElement} The arrow icon.
 * @description The arrow icon points down !
 */
export const ArrowIcon = ({ ...props }: React.SVGAttributes<SVGSVGElement>) => {
  return (
    <svg {...props} viewBox="0 0 21 20" xmlns="http://www.w3.org/2000/svg">
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M4.91058 6.91076C5.23602 6.58533 5.76366 6.58533 6.08909 6.91076L10.4998 11.3215L14.9106 6.91076C15.236 6.58533 15.7637 6.58533 16.0891 6.91076C16.4145 7.2362 16.4145 7.76384 16.0891 8.08928L11.0891 13.0893C10.7637 13.4147 10.236 13.4147 9.91058 13.0893L4.91058 8.08928C4.58514 7.76384 4.58514 7.2362 4.91058 6.91076Z"
      />
    </svg>
  );
};

/**
 * An up and down arrow icon component.
 *
 * @param {React.SVGAttributes<SVGSVGElement>} props - The props to pass to the SVG element.
 * @returns {React.ReactElement} The up and down arrow icon.
 * @description The up and down arrow icon points up and down !
 */
export const ArrowUpAndDownIcon = ({
  ...props
}: React.SVGAttributes<SVGSVGElement>) => {
  return (
    <svg {...props} viewBox="0 0 14 14" xmlns="http://www.w3.org/2000/svg">
      <path d="M6.46055 2.31984C6.75848 2.0262 7.24152 2.0262 7.53945 2.31984L10.275 5.01602C10.7556 5.4897 10.4152 6.29961 9.73558 6.29961H4.26442C3.58476 6.29961 3.24438 5.4897 3.72498 5.01602L6.46055 2.31984Z" />
      <path d="M6.46055 11.6794C6.75848 11.973 7.24152 11.973 7.53945 11.6794L10.275 8.9832C10.7556 8.50952 10.4152 7.69961 9.73558 7.69961H4.26442C3.58476 7.69961 3.24438 8.50952 3.72498 8.9832L6.46055 11.6794Z" />
    </svg>
  );
};
