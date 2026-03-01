import { SvgType } from "../../../packages/types/SvgType";
import React from "react";

const Clock = ({ ...props }: SvgType) => {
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
        d="M14.1654 8.50065C14.1654 11.9067 11.4047 14.6673 7.9987 14.6673C4.5927 14.6673 1.83203 11.9067 1.83203 8.50065C1.83203 5.09465 4.5927 2.33398 7.9987 2.33398C11.4047 2.33398 14.1654 5.09465 14.1654 8.50065Z"
        stroke="white"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M10.2868 10.4631L7.77344 8.96376V5.73242"
        stroke="white"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};

export default Clock;
