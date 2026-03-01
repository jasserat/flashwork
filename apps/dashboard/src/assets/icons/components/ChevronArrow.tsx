import React from "react";
import { SvgType } from "../../../../packages/types/SvgType";

const ChevronArrow = ({ ...props }: SvgType) => {
  return (
    <svg
      {...props}
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M5.52729 3.52925C5.78764 3.2689 6.20975 3.2689 6.4701 3.52925L10.4701 7.52925C10.7305 7.7896 10.7305 8.21171 10.4701 8.47206L6.4701 12.4721C6.20975 12.7324 5.78764 12.7324 5.52729 12.4721C5.26694 12.2117 5.26694 11.7896 5.52729 11.5292L9.05589 8.00065L5.52729 4.47206C5.26694 4.21171 5.26694 3.7896 5.52729 3.52925Z"
        fill="#9E9E9E"
      />
    </svg>
  );
};

export default ChevronArrow;
