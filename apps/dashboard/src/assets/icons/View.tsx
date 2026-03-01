import { SvgType } from "../../../packages/types/SvgType";
import React from "react";

const View = ({ ...props }: SvgType) => {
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
        fillRule="evenodd"
        clipRule="evenodd"
        d="M10.106 8.53573C10.106 9.69973 9.16196 10.6431 7.99796 10.6431C6.83396 10.6431 5.89062 9.69973 5.89062 8.53573C5.89062 7.37107 6.83396 6.42773 7.99796 6.42773C9.16196 6.42773 10.106 7.37107 10.106 8.53573Z"
        stroke="white"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M7.99736 13.404C10.536 13.404 12.858 11.5786 14.1654 8.53597C12.858 5.4933 10.536 3.66797 7.99736 3.66797H8.00003C5.46136 3.66797 3.13936 5.4933 1.83203 8.53597C3.13936 11.5786 5.46136 13.404 8.00003 13.404H7.99736Z"
        stroke="white"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};

export default View;
