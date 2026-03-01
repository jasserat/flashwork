import { SvgType } from "../../../packages/types/SvgType";
import React from "react";

const Download = ({ ...props }: SvgType) => {
  return (
    <svg
      {...props}
      width="20"
      height="20"
      viewBox="0 0 20 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12.282 2.30081H6.73871C5.00538 2.29414 3.58538 3.67497 3.54371 5.40831V14.3558C3.50621 16.1075 4.89621 17.5575 6.64704 17.595C6.67788 17.595 6.70871 17.5958 6.73871 17.595H13.3954C15.137 17.5333 16.5137 16.0983 16.5037 14.3558V6.69747L12.282 2.30081Z"
        stroke="#212121"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M12.0625 2.29102V4.71518C12.0625 5.89852 13.02 6.85768 14.2033 6.86102H16.4983"
        stroke="#212121"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M9.70182 13.29V8.25586"
        stroke="#212121"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M7.75 11.3281L9.70417 13.2906L11.6583 11.3281"
        stroke="#212121"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};

export default Download;
