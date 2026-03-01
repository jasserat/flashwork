import { SvgType } from "../../../packages/types/SvgType";
import React from "react";

const Delete = ({ ...props }: SvgType) => {
  return (
    <svg
      {...props}
      width="16"
      height="17"
      viewBox="0 0 16 17"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M12.8825 6.8125C12.8825 6.8125 12.5205 11.3025 12.3105 13.1938C12.2105 14.0972 11.6525 14.6265 10.7385 14.6432C8.99921 14.6745 7.25788 14.6765 5.51921 14.6398C4.63987 14.6218 4.09121 14.0858 3.99321 13.1985C3.78188 11.2905 3.42188 6.8125 3.42188 6.8125"
        stroke="white"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M13.8053 4.65951H2.5"
        stroke="white"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M11.6284 4.65998C11.105 4.65998 10.6544 4.28998 10.5517 3.77732L10.3897 2.96665C10.2897 2.59265 9.95102 2.33398 9.56502 2.33398H6.74302C6.35702 2.33398 6.01835 2.59265 5.91835 2.96665L5.75635 3.77732C5.65369 4.28998 5.20302 4.65998 4.67969 4.65998"
        stroke="white"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};

export default Delete;
