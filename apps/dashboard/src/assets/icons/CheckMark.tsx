import React from "react";
import { SvgType } from "../../../packages/types/SvgType";

const CheckMark = ({ ...props }: SvgType) => {
  return (
    <svg
      {...props}
      width="10"
      height="8"
      viewBox="0 0 10 8"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M1.43994 4.0002L3.81394 6.3732L8.55994 1.6272"
        stroke="#fff"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};

export default CheckMark;
