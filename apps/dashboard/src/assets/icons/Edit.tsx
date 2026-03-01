import { SvgType } from "../../../packages/types/SvgType";
import React from "react";

const Edit = ({ ...props }: SvgType) => {
  return (
    <svg
      {...props}
      width="14"
      height="13"
      viewBox="0 0 14 13"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M8.16406 12.1292H12.9991"
        stroke="white"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M7.52001 1.02986C8.0371 0.411858 8.96666 0.321237 9.59748 0.827822C9.63236 0.855305 10.753 1.72586 10.753 1.72586C11.446 2.14479 11.6613 3.0354 11.2329 3.71506C11.2102 3.75146 4.87463 11.6763 4.87463 11.6763C4.66385 11.9393 4.34389 12.0945 4.00194 12.0982L1.57569 12.1287L1.02902 9.81488C0.952442 9.48953 1.02902 9.14785 1.2398 8.8849L7.52001 1.02986Z"
        stroke="white"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M6.34766 2.5L9.98249 5.29142"
        stroke="white"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};

export default Edit;
