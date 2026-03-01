/**
 * A checkmark icon.
 *
 * @param {{ [prop: string]: unknown }} [props] - The props to pass to the SVG element.
 * @returns {React.ReactElement} The checkmark icon.
 * @description this icon uses stroke parameter to change the color of the icon
 * you need to add the stroke parameter to the svg element
 * @see {@link https://heroicons.com/}
 */

export const CheckIcon = ({ ...props }: React.SVGAttributes<SVGSVGElement>) => {
  return (
    <svg
      {...props}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      stroke="currentColor"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="m4.5 12.75 6 6 9-13.5"
      />
    </svg>
  );
};
